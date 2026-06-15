from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
import io

def generate_candidate_pdf(candidate_name, report_data):
    buffer = io.BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=letter)
    styles = getSampleStyleSheet()
    story = []

    # Title
    story.append(Paragraph(f"TrustHire AI - Candidate Trust Report", styles['Title']))
    story.append(Spacer(1, 12))

    # Candidate Name
    story.append(Paragraph(f"Candidate: {candidate_name}", styles['Heading2']))
    story.append(Spacer(1, 12))

    # Overall Trust Score
    score = report_data.get('final_score', 0)
    rating = report_data.get('rating', 'N/A')
    story.append(Paragraph(f"Overall Trust Score: {score}/100 ({rating} Confidence)", styles['Heading3']))
    story.append(Spacer(1, 12))

    # Breakdown Table
    breakdown = report_data.get('breakdown', {})
    data = [
        ["Metric", "Score"],
        ["Skill Consistency", f"{breakdown.get('skill_consistency', 0)}%"],
        ["Timeline Integrity", f"{breakdown.get('timeline_integrity', 0)}%"],
        ["Assessment Performance", f"{breakdown.get('assessment_performance', 0)}%"]
    ]
    t = Table(data, colWidths=[200, 100])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.dodgerblue),
        ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
        ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
        ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
        ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
        ('BACKGROUND', (0, 1), (-1, -1), colors.beige),
        ('GRID', (0, 0), (-1, -1), 1, colors.black)
    ]))
    story.append(t)
    story.append(Spacer(1, 24))

    # Risk Indicators
    risks = report_data.get('risks', [])
    if risks:
        story.append(Paragraph("Identified Risk Indicators:", styles['Heading3']))
        for risk in risks:
            story.append(Paragraph(f"• {risk}", styles['Normal']))
            story.append(Spacer(1, 6))

    doc.build(story)
    buffer.seek(0)
    return buffer
