"""Generate Saijeet Upadhyay company-ready PDF CV."""

from pathlib import Path
from fpdf import FPDF
from fpdf.enums import XPos, YPos

OUT = Path(__file__).resolve().parents[1] / "public" / "resume" / "Saijeet-Upadhyay-Resume.pdf"

ACCENT = (240, 115, 22)
INK = (22, 26, 32)
MUTED = (90, 98, 110)
LINK = (30, 90, 160)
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


def project_entry(pdf: CV, title: str, detail: str, url: str | None = None) -> None:
    pdf.set_x(pdf.l_margin)
    pdf.set_font("Helvetica", "B", 9)
    pdf.set_text_color(*INK)
    pdf.cell(0, 4.5, clean(title), new_x=XPos.LMARGIN, new_y=YPos.NEXT)
    pdf.set_font("Helvetica", "", 9)
    pdf.set_text_color(*MUTED)
    pdf.multi_cell(0, 4.2, clean(detail), new_x=XPos.LMARGIN, new_y=YPos.NEXT)
    if url:
        pdf.set_font("Helvetica", "U", 8)
        pdf.set_text_color(*LINK)
        pdf.cell(
            0,
            4,
            clean(url.replace("https://", "").replace("www.", "")),
            link=url,
            new_x=XPos.LMARGIN,
            new_y=YPos.NEXT,
        )
    pdf.set_text_color(*INK)
    pdf.ln(0.8)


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
        "Senior Frontend Developer  |  UI  |  Project Lead",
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
        "Senior frontend developer (since 2024) and project lead who crafts clean UI "
        "and owns delivery from scope to launch. 50+ websites over 4 years, including many "
        "travel brands beyond the featured case studies. Experienced building responsive "
        "interfaces in React and custom WordPress themes (vanilla JS + SCSS), translating "
        "designs into pixel-perfect production UI, and leading client communication. "
        "SEO and site optimization focus mainly from 2026. Delivered production sites for travel, "
        "education, and agency brands, plus confidential international work and frontend UI "
        "for enterprise data load / transform / sync workflows.",
    )

    section(pdf, "Experience")

    job_header(pdf, "Senior Frontend Developer | UI | Project Lead", "2024 - Present")
    company_line(pdf, "Last Door Solutions & client delivery", "Full-time / client work")
    body(
        pdf,
        "Senior frontend developer since 2024 - building modern interfaces, leading projects, "
        "and owning UI delivery across travel, education, and agency brands. SEO focus mainly from 2026.",
    )
    for item in [
        "50+ websites over 4 years, including many additional travel frontend builds beyond featured projects",
        "Designed and developed sherpatashi.com end to end (UI + frontend, 2026)",
        "Project lead and frontend/UI delivery across Discovery World Trekking, Nepal Alternative Treks (2023), Himalaya Trip (2023), Capstone Debate, Wild Yak, Nepal River Runner (2025), Nature Excursion (2025)",
        "Complete frontend for Travel Max Guide (2022); development lead on Film in Nepal",
        "Frontend UI for confidential enterprise data load / transform / sync workflows",
        "Pixel-perfect design-to-development workflow from Figma specs to production UI",
        "Custom WordPress themes (vanilla JS + SCSS); Gatsby to React migrations for Idealaya and Last Door only",
        "Microsoft Azure, Basecamp for tasks, Slack for communication; confidential white-label work (US, AU, global)",
    ]:
        bullet(pdf, item)
    pdf.ln(1.5)

    job_header(pdf, "Web Developer (Junior) | Frontend & UI", "Dec 2022 - 2023")
    company_line(pdf, "Last Door Solutions", "Full-time")
    body(
        pdf,
        "Built and maintained modern client interfaces with clean UI, React architecture, "
        "and performance. Contributed to agency property updates and frontend delivery.",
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
        (
            "Sherpa Tashi (2026)",
            "End-to-end design + frontend",
            "https://sherpatashi.com/",
        ),
        (
            "Discovery World Trekking (2024+)",
            "Project lead, frontend delivery",
            "https://www.discoveryworldtrekking.com/",
        ),
        (
            "Nepal Alternative Treks (2023)",
            "Frontend lead and project lead",
            "https://nepalalternativetreks.com/",
        ),
        (
            "Himalaya Trip (2023)",
            "Project lead, frontend, UI updates",
            "https://himalayatrip.com/",
        ),
        (
            "Film in Nepal",
            "Development lead / frontend",
            "https://filminnepal.com/",
        ),
        (
            "Nepal River Runner (2025)",
            "Project lead and frontend delivery",
            "https://nepalriverrunner.com/",
        ),
        (
            "Nature Excursion (2025)",
            "Project lead and delivery",
            "https://natureexcursion.com/",
        ),
        (
            "Travel Max Guide (2022)",
            "Complete frontend",
            "https://travelmaxguide.com/",
        ),
        (
            "Idealaya",
            "Gatsby to React migration",
            "https://idealaya.com/",
        ),
        (
            "Last Door Solutions",
            "Gatsby to React migration",
            "https://lastdoorsolutions.com/",
        ),
        (
            "Capstone Debate",
            "Project lead, frontend delivery",
            "https://capstonedebate.com/",
        ),
        (
            "Wild Yak Journeys",
            "Project lead, frontend delivery",
            "https://wildyakjourneys.com/",
        ),
    ]
    for title, detail, url in projects:
        project_entry(pdf, title, detail, url)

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
