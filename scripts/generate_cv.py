"""Generate a clean, general-purpose CV PDF for the portfolio's download button.
Content is sourced from Adam Mawano's real CV — reframed as a general
portfolio CV (not tied to one specific job application reference number).
"""
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable,
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_LEFT

INK = HexColor('#16181c')
DIM = HexColor('#54585f')
AMBER = HexColor('#b3711f')  # darkened for print contrast
LINE = HexColor('#d8d8d4')

styles = getSampleStyleSheet()

name_style = ParagraphStyle('Name', parent=styles['Normal'], fontName='Helvetica-Bold',
                             fontSize=22, textColor=INK, leading=24, spaceAfter=1)
title_style = ParagraphStyle('Title', parent=styles['Normal'], fontName='Helvetica-Bold',
                              fontSize=10, textColor=AMBER, leading=12.5,
                              spaceAfter=5, tracking=1)
contact_style = ParagraphStyle('Contact', parent=styles['Normal'], fontName='Helvetica',
                                fontSize=9, textColor=DIM, leading=13)
section_style = ParagraphStyle('Section', parent=styles['Normal'], fontName='Helvetica-Bold',
                                fontSize=10.5, textColor=INK, leading=14,
                                spaceBefore=6, spaceAfter=3)
body_style = ParagraphStyle('Body', parent=styles['Normal'], fontName='Helvetica',
                             fontSize=9.5, textColor=DIM, leading=13.5, alignment=TA_LEFT)
role_style = ParagraphStyle('Role', parent=styles['Normal'], fontName='Helvetica-Bold',
                             fontSize=10, textColor=INK, leading=13)
org_style = ParagraphStyle('Org', parent=styles['Normal'], fontName='Helvetica',
                            fontSize=9.5, textColor=AMBER, leading=13)
period_style = ParagraphStyle('Period', parent=styles['Normal'], fontName='Helvetica',
                               fontSize=9, textColor=DIM, leading=13, alignment=2)
bullet_style = ParagraphStyle('Bullet', parent=body_style, leftIndent=10, bulletIndent=0,
                               spaceAfter=1, leading=13)
skill_style = ParagraphStyle('Skill', parent=styles['Normal'], fontName='Helvetica',
                              fontSize=9, textColor=DIM, leading=13)


def section_rule():
    return HRFlowable(width='100%', thickness=0.75, color=LINE, spaceBefore=0, spaceAfter=8)


def build():
    doc = SimpleDocTemplate(
        '/home/claude/portfolio/public/assets/cv.pdf',
        pagesize=A4,
        leftMargin=20 * mm, rightMargin=20 * mm,
        topMargin=9 * mm, bottomMargin=8 * mm,
        title='Adam Mawano — CV',
        author='Adam Mawano',
    )

    story = []

    story.append(Paragraph('ADAM MAWANO', name_style))
    story.append(Paragraph('VENTILATION OFFICER, KAMOA-KAKULA — ELECTROMECHANICAL ENGINEER', title_style))
    story.append(Paragraph(
        'adamawano28@gmail.com &nbsp;·&nbsp; +243 973 322 705 &nbsp;·&nbsp; '
        'Kolwezi, Lualaba Province, DR Congo &nbsp;·&nbsp; linkedin.com/in/adam-mawano-428700225',
        contact_style,
    ))
    story.append(Spacer(1, 4))
    story.append(section_rule())

    story.append(Paragraph('PROFESSIONAL SUMMARY', section_style))
    story.append(Paragraph(
        'Electromechanical engineer (Bac+5) and Ventilation Officer at the Kamoa-Kakula Mining Complex, '
        'with hands-on experience in underground mine ventilation monitoring, occupational hygiene '
        'surveillance and workplace air-quality compliance. Builds real-time monitoring platforms and data models '
        '(Python, Power BI, IIoT) alongside fieldwork, with a particular focus on turning ventilation '
        'and hygiene data into decisions supervisors can act on. Bilingual (French/English), '
        'Swahili-speaking, with a sound understanding of mining HSE legislation and a systematic '
        'approach to complex underground environments.',
        body_style,
    ))

    story.append(Paragraph('PROFESSIONAL EXPERIENCE', section_style))

    def experience_block(org, role, period, bullets):
        story.append(Table(
            [[Paragraph(role, role_style), Paragraph(period, period_style)]],
            colWidths=[130 * mm, 40 * mm],
            style=TableStyle([
                ('LEFTPADDING', (0, 0), (-1, -1), 0), ('RIGHTPADDING', (0, 0), (-1, -1), 0),
                ('TOPPADDING', (0, 0), (-1, -1), 0), ('BOTTOMPADDING', (0, 0), (-1, -1), 0),
                ('VALIGN', (0, 0), (-1, -1), 'BOTTOM'),
            ]),
        ))
        story.append(Paragraph(org, org_style))
        story.append(Spacer(1, 3))
        for b in bullets:
            story.append(Paragraph(f'&bull;&nbsp;&nbsp;{b}', bullet_style))
        story.append(Spacer(1, 6))

    experience_block(
        'Kamoa Copper SA — Kamoa-Kakula Mining Complex, Kakula North',
        'Ventilation Officer',
        'Apr 2026 — Present',
        [
            'Joined in April 2026 as a Ventilation &amp; Occupational Hygiene Professional Intern; now serving as Ventilation Officer.',
            'Monitor primary, auxiliary and booster fans across all active headings.',
            'Deploy and retrieve occupational hygiene sampling equipment for dust, gas and heat monitoring.',
            'Verify instrument calibration validity and escalate anomalies to the responsible engineer.',
            'Contribute to daily, weekly and monthly ventilation and occupational hygiene reports.',
            'Follow up construction ventilation plans on site to verify correct air distribution.',
        ],
    )
    experience_block(
        'Kamoto Copper Company (KCC) — Luilu Engineering, Kolwezi',
        'Engineering Intern — 2nd placement',
        'Dec 2024 — Feb 2025',
        [
            'Applied predictive maintenance techniques to heavy industrial equipment in an active copper-processing environment.',
            'Supported failure mode analysis and proposed long-term reliability improvement measures.',
            'Consolidated CMMS data and produced maintenance planning reports for engineering management.',
        ],
    )
    experience_block(
        'Kamoto Copper Company (KCC) — Luilu Engineering, Kolwezi',
        'Engineering Intern — 1st placement',
        'Jan 2023 — Apr 2023',
        [
            'Designed and implemented preventive and corrective maintenance schedules for a fleet of mobile cranes and industrial forklifts.',
            'Reduced unplanned stoppages by optimizing maintenance intervals and introducing equipment availability KPIs.',
            'Used CMMS for comprehensive intervention tracking and equipment performance reporting.',
        ],
    )

    story.append(Paragraph('EDUCATION', section_style))
    story.append(Table(
        [[Paragraph('University of Kolwezi — Polytechnic Faculty', role_style),
          Paragraph('2019 — 2025', period_style)]],
        colWidths=[130 * mm, 40 * mm],
        style=TableStyle([
            ('LEFTPADDING', (0, 0), (-1, -1), 0), ('RIGHTPADDING', (0, 0), (-1, -1), 0),
            ('TOPPADDING', (0, 0), (-1, -1), 0), ('BOTTOMPADDING', (0, 0), (-1, -1), 0),
        ]),
    ))
    story.append(Paragraph('Master of Engineering — Electromechanical Engineering (Bac+5 / Licence)', org_style))
    story.append(Paragraph('Foundation Degree — Electromechanical Engineering (Bac+3 / Graduat)', body_style))
    story.append(Spacer(1, 4))
    story.append(Paragraph(
        '<b>Additional training:</b> Microsoft Office (data analysis, dashboards &amp; technical reporting) '
        '&nbsp;·&nbsp; CMMS / GMAO (asset lifecycle &amp; work order management) '
        '&nbsp;·&nbsp; Mining Site HSE Awareness (hazard identification &amp; risk assessment)',
        body_style,
    ))

    story.append(Paragraph('SKILLS &amp; COMPETENCIES', section_style))
    skills = [
        'Underground Ventilation Monitoring', 'Occupational Hygiene Sampling',
        'Workplace Risk &amp; Hazard Assessment', 'Instrument Calibration Verification',
        'HSE Legislation — Mining Environment', 'CMMS / GMAO Management',
        'Electromechanical Maintenance', 'Data Analysis &amp; Power BI Modelling',
        'Python &amp; Statistical Analysis (Minitab)', 'IIoT — Modbus, MQTT, REST APIs',
        'Problem Solving &amp; Systematic Thinking', 'Cross-functional Team Collaboration',
    ]
    rows = [skills[i:i + 2] for i in range(0, len(skills), 2)]
    story.append(Table(
        [[Paragraph(f'&bull;&nbsp;&nbsp;{c}', skill_style) for c in row] for row in rows],
        colWidths=[85 * mm, 85 * mm],
        style=TableStyle([
            ('LEFTPADDING', (0, 0), (-1, -1), 0), ('RIGHTPADDING', (0, 0), (-1, -1), 6),
            ('TOPPADDING', (0, 0), (-1, -1), 0.5), ('BOTTOMPADDING', (0, 0), (-1, -1), 0.5),
        ]),
    ))

    story.append(Paragraph('LANGUAGES', section_style))
    story.append(Paragraph('French — Native &nbsp;&nbsp;·&nbsp;&nbsp; English — Bilingual &nbsp;&nbsp;·&nbsp;&nbsp; Swahili — Native', body_style))

    doc.build(story)


if __name__ == '__main__':
    build()
    print('CV written.')
