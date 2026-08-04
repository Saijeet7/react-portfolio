"""Generate Saijeet Upadhyay company-ready PDF CV."""

from pathlib import Path
from fpdf import FPDF
from fpdf.enums import XPos, YPos

OUT = Path(__file__).resolve().parents[1] / "public" / "resume" / "Saijeet-Upadhyay-Resume.pdf"

ACCENT = (240, 115, 22)
INK = (22, 26, 32)
MUTED = (90, 98, 110)
RULE = (210, 214, 220)


class CV(FPDF):
    def footer(self):
        self.set_y(-12)
        self.set_font("Helvetica", "", 8)
        self.set_text_color(*MUTED)
        self.cell(
            0,
            8,
            f"Saijeet Upadhyay  |  Page {self.page_no()}/{{nb}}",
            align="C",
        )


def clean(text: str) -> str:
    return (
        text.replace("\u2014", "-")
        .replace("\u2013", "-")
        .replace("\u00b7", "|")
        .replace("\u2019", "'")
        .replace("\u2018", "'")
        .replace("\u201c", '"')
        .replace("\u201d", '"')
        .replace("&", "and")
        .encode("latin-1", "replace")
        .decode("latin-1")
    )


def section(pdf: CV, title: str) -> None:
    pdf.ln(3)
    pdf.set_font("Helvetica", "B", 11)
    pdf.set_text_color(*ACCENT)
    pdf.cell(0, 6, title.upper(), new_x=XPos.LMARGIN, new_y=YPos.NEXT)
    pdf.set_draw_color(*RULE)
    pdf.set_line_width(0.4)
    y = pdf.get_y()
    pdf.line(pdf.l_margin, y, pdf.w - pdf.r_margin, y)
    pdf.ln(3)
    pdf.set_text_color(*INK)


def job_header(pdf: CV, title: str, period: str) -> None:
    usable = pdf.w - pdf.l_margin - pdf.r_margin
    pdf.set_font("Helvetica", "B", 10)
    pdf.set_text_color(*INK)
    pdf.cell(usable * 0.68, 5, clean(title))
    pdf.set_font("Helvetica", "", 9)
    pdf.set_text_color(*MUTED)
    pdf.cell(
        usable * 0.32,
        5,
        clean(period),
        align="R",
        new_x=XPos.LMARGIN,
        new_y=YPos.NEXT,
    )


def company_line(pdf: CV, company: str, kind: str = "") -> None:
    pdf.set_font("Helvetica", "I", 9)
    pdf.set_text_color(*MUTED)
    label = company if not kind else f"{company}  |  {kind}"
    pdf.multi_cell(0, 4.5, clean(label), new_x=XPos.LMARGIN, new_y=YPos.NEXT)
    pdf.set_text_color(*INK)


def body(pdf: CV, text: str) -> None:
    pdf.set_x(pdf.l_margin)
    pdf.set_font("Helvetica", "", 9)
    pdf.set_text_color(*INK)
    pdf.multi_cell(0, 4.4, clean(text), new_x=XPos.LMARGIN, new_y=YPos.NEXT)


def bullet(pdf: CV, text: str) -> None:
    pdf.set_x(pdf.l_margin)
    pdf.set_font("Helvetica", "", 9)
    pdf.set_text_color(*INK)
    indent = 5
    usable = pdf.w - pdf.l_margin - pdf.r_margin - indent
    pdf.cell(indent, 4.4, "-")
    pdf.multi_cell(usable, 4.4, clean(text), new_x=XPos.LMARGIN, new_y=YPos.NEXT)


def build() -> None:
    pdf = CV(format="A4", unit="mm")
    pdf.alias_nb_pages()
    pdf.set_auto_page_break(auto=True, margin=16)
    pdf.set_margins(16, 14, 16)
    pdf.add_page()

    pdf.set_font("Helvetica", "B", 20)
    pdf.set_text_color(*INK)
    pdf.cell(0, 9, "Saijeet Upadhyay", new_x=XPos.LMARGIN, new_y=YPos.NEXT)

    pdf.set_font("Helvetica", "B", 11)
    pdf.set_text_color(*ACCENT)
    pdf.cell(
        0,
        6,
        "Frontend Developer  |  UI  |  Project Lead",
        new_x=XPos.LMARGIN,
        new_y=YPos.NEXT,
    )

    pdf.set_font("Helvetica", "", 9)
    pdf.set_text_color(*MUTED)
    pdf.multi_cell(
        0,
        4.5,
        clean(
            "Kathmandu, Nepal  |  saijeet2022@gmail.com  |  saijeet.com\n"
            "LinkedIn: linkedin.com/in/saijeet-upadhyay-370b111a1  |  "
            "GitHub: github.com/Saijeet7"
        ),
        new_x=XPos.LMARGIN,
        new_y=YPos.NEXT,
    )

    section(pdf, "Professional Summary")
    body(
        pdf,
        "Frontend developer and project lead who crafts clean UI and owns delivery "
        "from scope to launch. 50+ websites over 4 years, including many travel brands "
        "beyond the featured case studies. Experienced building responsive interfaces in React and "
        "custom WordPress themes (vanilla JS + SCSS), translating designs into pixel-perfect "
        "production UI, and leading client communication. "
        "SEO and site optimization focus mainly from 2026. Delivered production sites for travel, "
        "education, and agency brands, plus confidential international contract work and "
        "frontend UI for an enterprise data load / transform / sync platform.",
    )

    section(pdf, "Experience")

    job_header(pdf, "Project Lead | Frontend Developer | UI", "Ongoing")
    company_line(
        pdf,
        "Client digital delivery (travel & education brands)",
        "Client delivery",
    )
    body(
        pdf,
        "Lead and build production websites end to end - frontend development, UI "
        "implementation, and project management. SEO focus mainly from 2026.",
    )
    for item in [
        "50+ websites over 4 years, including many additional travel frontend builds beyond featured projects",
        "Designed and developed sherpatashi.com end to end (UI + frontend, 2026)",
        "Project lead and frontend/UI delivery across Discovery World Trekking, Nepal Alternative Treks (2023), Himalaya Trip (2023), Capstone Debate, Wild Yak, Nepal River Runner (2025), Nature Excursion (2025)",
        "Complete frontend for Travel Max Guide (2022); development lead on Film in Nepal",
        "Pixel-perfect design-to-development workflow from Figma specs to production UI",
        "Custom WordPress themes (vanilla JS + SCSS); Gatsby to React migrations for Idealaya and Last Door only",
        "SEO work mainly from 2026; confidential white-label / contract work for USA, Australia, and other markets",
    ]:
        bullet(pdf, item)
    pdf.ln(1.5)

    job_header(pdf, "Frontend Developer | UI", "Contract")
    company_line(pdf, "Enterprise data platform (confidential)", "Product")
    body(
        pdf,
        "Frontend and UI for a confidential enterprise data platform - load, transform, "
        "and sync workflows for operational data at scale.",
    )
    pdf.ln(1)

    job_header(pdf, "Web Developer (Junior) | Frontend & UI", "Dec 2022 - Present")
    company_line(pdf, "Last Door Solutions", "Full-time")
    body(
        pdf,
        "Build and maintain modern client interfaces with clean UI, React architecture, "
        "and performance. Migrated agency properties from Gatsby to the latest React stack.",
    )
    pdf.ln(1)

    job_header(pdf, "Web Developer | Frontend", "Jun 2022 - Dec 2022")
    company_line(pdf, "Last Door Solutions", "Internship")
    body(
        pdf,
        "Contributed to client website delivery and shipped UI features across active projects.",
    )

    section(pdf, "Selected Projects")
    projects = [
        ("Sherpa Tashi (2026)", "End-to-end design + frontend - sherpatashi.com"),
        (
            "Discovery World Trekking (2024+)",
            "Project lead, frontend delivery - discoveryworldtrekking.com",
        ),
        (
            "Nepal Alternative Treks (2023) / Himalaya Trip (2023)",
            "Frontend lead and project lead",
        ),
        (
            "Film in Nepal",
            "Development lead / frontend on a production film-services brand - filminnepal.com",
        ),
        (
            "Nepal River Runner / Nature Excursion (2025)",
            "Project lead and frontend delivery",
        ),
        ("Travel Max Guide (2022)", "Complete frontend - travelmaxguide.com"),
        (
            "Idealaya / Last Door",
            "Gatsby to React migrations - idealaya.com, lastdoorsolutions.com",
        ),
    ]
    for title, detail in projects:
        pdf.set_x(pdf.l_margin)
        pdf.set_font("Helvetica", "B", 9)
        pdf.set_text_color(*INK)
        pdf.cell(0, 4.5, clean(title), new_x=XPos.LMARGIN, new_y=YPos.NEXT)
        pdf.set_font("Helvetica", "", 9)
        pdf.set_text_color(*MUTED)
        pdf.multi_cell(0, 4.2, clean(detail), new_x=XPos.LMARGIN, new_y=YPos.NEXT)
        pdf.set_text_color(*INK)

    section(pdf, "Skills")
    skills = [
        (
            "Frontend & UI",
            "HTML, CSS, SCSS, Tailwind CSS, JavaScript, TypeScript, React, Next.js, styled-components, WordPress, UI Design, Responsive UI, Pixel-perfect UI",
        ),
        ("Tools", "Figma, Git, Microsoft Azure, Basecamp, Slack"),
        ("Delivery", "Project Lead, Project Management, SEO (mainly from 2026), Enterprise data UI"),
        ("Other", "Python"),
    ]
    for label, values in skills:
        pdf.set_x(pdf.l_margin)
        pdf.set_font("Helvetica", "B", 9)
        pdf.set_text_color(*INK)
        pdf.cell(34, 4.5, clean(label + ":"))
        pdf.set_font("Helvetica", "", 9)
        pdf.set_text_color(*MUTED)
        usable = pdf.w - pdf.l_margin - pdf.r_margin - 34
        pdf.multi_cell(usable, 4.5, clean(values), new_x=XPos.LMARGIN, new_y=YPos.NEXT)
        pdf.set_text_color(*INK)

    section(pdf, "Education")
    job_header(pdf, "Bachelor's degree, Information Technology", "2020 - 2022")
    company_line(pdf, "University of Wolverhampton", "Graduated")

    section(pdf, "Certifications")
    bullet(
        pdf,
        "The Complete JavaScript Course 2025: From Zero to Expert! - Udemy (May 2026)",
    )
    bullet(
        pdf,
        "Django with React | An Ecommerce Website - Udemy (Jul 2022)",
    )

    OUT.parent.mkdir(parents=True, exist_ok=True)
    pdf.output(str(OUT))
    print(f"Wrote {OUT} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    build()
