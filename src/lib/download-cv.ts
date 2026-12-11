import { toast } from 'sonner'

interface DownloadProfile {
  full_name?: string | null
  email?: string | null
  job_titles?: string[] | null
  location?: string | null
  github_url?: string | null
  linkedin_url?: string | null
  portfolio_url?: string | null
}

export async function downloadCVAsPDF(
  cvContent: string,
  filename: string,
  profile?: DownloadProfile,
  headerStyle: 'blue' | 'image' = 'blue',
) {
  const { jsPDF } = await import('jspdf')
  const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' })
  const W = pdf.internal.pageSize.getWidth()
  const H = pdf.internal.pageSize.getHeight()
  const L = 14
  const R = W - 14
  const SAFE_B = H - 14
  let y = 14
  let page = 1

  const hex = (h: string): [number, number, number] => [
    parseInt(h.slice(1, 3), 16),
    parseInt(h.slice(3, 5), 16),
    parseInt(h.slice(5, 7), 16),
  ]

  const drawFooter = () => {
    pdf.setDrawColor(...hex('#e5e7eb'))
    pdf.setLineWidth(0.3)
    pdf.line(L, H - 12, R, H - 12)
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(7)
    pdf.setTextColor(150, 150, 150)
    pdf.text(`Page ${page}`, W / 2, H - 5, { align: 'center' })
  }

  const addPage = () => { drawFooter(); pdf.addPage(); page++; y = 14 }
  const need = (mm: number) => { if (y + mm > SAFE_B) addPage() }

  // ── Header block ──────────────────────────────────────────────────────────
  if (profile?.full_name) {
    const HEADER_H = 38

    if (headerStyle === 'image') {
      try {
        const resp = await fetch('/images/resume-header.png')
        const blob = await resp.blob()
        const base64 = await new Promise<string>((resolve) => {
          const reader = new FileReader()
          reader.onloadend = () => resolve(reader.result as string)
          reader.readAsDataURL(blob)
        })
        // Calculate height preserving aspect ratio
        const imgEl = await new Promise<HTMLImageElement>((resolve) => {
          const img = new Image()
          img.onload = () => resolve(img)
          img.src = base64
        })
        const aspectRatio = imgEl.naturalHeight / imgEl.naturalWidth
        const imgH = W * aspectRatio
        pdf.addImage(base64, 'PNG', 0, 0, W, imgH)
        y = imgH + 4
      } catch {
        pdf.setFillColor(...hex('#dbeafe'))
        pdf.roundedRect(0, 0, W, HEADER_H, 0, 0, 'F')
        y = HEADER_H + 4
      }
    } else {
      pdf.setFillColor(...hex('#dbeafe'))
      pdf.roundedRect(0, 0, W, HEADER_H, 0, 0, 'F')
      y = HEADER_H + 4
    }

    // Name
    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(16)
    pdf.setTextColor(...hex('#0f172a'))
    pdf.text(profile.full_name, W / 2, 12, { align: 'center' })

    // Job titles
    if (profile.job_titles?.length) {
      pdf.setFont('helvetica', 'bold')
      pdf.setFontSize(8)
      pdf.setTextColor(...hex('#1e40af'))
      pdf.text(profile.job_titles.slice(0, 4).join(' · '), W / 2, 19, { align: 'center' })
    }

    // Contact line
    const contactParts: string[] = []
    if (profile.location) contactParts.push(profile.location)
    if (profile.email) contactParts.push(profile.email)
    if (profile.github_url) contactParts.push('GitHub: ' + profile.github_url.replace('https://', ''))
    if (profile.linkedin_url) contactParts.push('LinkedIn: ' + profile.linkedin_url.replace('https://', ''))
    if (profile.portfolio_url) contactParts.push('Portfolio: ' + profile.portfolio_url.replace('https://', ''))

    if (contactParts.length) {
      pdf.setFont('helvetica', 'normal')
      pdf.setFontSize(7)
      pdf.setTextColor(...hex('#475569'))
      const contactLine = contactParts.join('  ·  ')
      const wrapped = pdf.splitTextToSize(contactLine, R - L)
      pdf.text(wrapped, W / 2, 26, { align: 'center' })
    }
  }

  // ── CV content ────────────────────────────────────────────────────────────
  for (const raw of cvContent.split('\n')) {
    const line = raw.trimEnd()

    if (line.startsWith('# ')) {
      // Skip h1 if we already rendered the name in the header
      if (profile?.full_name) continue
      need(10)
      pdf.setFont('helvetica', 'bold'); pdf.setFontSize(16); pdf.setTextColor(...hex('#0f172a'))
      pdf.text(line.slice(2), W / 2, y, { align: 'center' }); y += 8

    } else if (line.startsWith('## ')) {
      need(10); y += 2
      pdf.setFont('helvetica', 'bold'); pdf.setFontSize(8); pdf.setTextColor(...hex('#2563eb'))
      pdf.text(line.slice(3).toUpperCase(), L, y)
      pdf.setDrawColor(...hex('#e2e8f0')); pdf.setLineWidth(0.3); pdf.line(L, y + 1.5, R, y + 1.5); y += 6

    } else if (line.startsWith('### ')) {
      need(7)
      pdf.setFont('helvetica', 'bold'); pdf.setFontSize(9); pdf.setTextColor(...hex('#1e293b'))
      pdf.text(line.slice(4), L, y); y += 5

    } else if (line.startsWith('- ') || line.startsWith('* ')) {
      const text = line.slice(2).replace(/\*\*(.*?)\*\*/g, '$1')
      const wrapped = pdf.splitTextToSize(`• ${text}`, R - L - 4)
      need(wrapped.length * 4.5 + 1)
      pdf.setFont('helvetica', 'normal'); pdf.setFontSize(8); pdf.setTextColor(...hex('#475569'))
      pdf.text(wrapped, L + 3, y); y += wrapped.length * 4.5 + 1

    } else if (line.trim() === '' || line.trim() === '---') {
      y += 2

    } else {
      const text = line.replace(/\*\*(.*?)\*\*/g, '$1')
      const wrapped = pdf.splitTextToSize(text, R - L)
      need(wrapped.length * 4.5 + 1)
      pdf.setFont('helvetica', 'normal'); pdf.setFontSize(8); pdf.setTextColor(...hex('#475569'))
      pdf.text(wrapped, L, y, { align: 'justify', maxWidth: R - L }); y += wrapped.length * 4.5 + 1
    }
  }

  drawFooter()

  const blob = pdf.output('blob')
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  setTimeout(() => URL.revokeObjectURL(url), 10000)
  toast.success('CV downloaded')
}
