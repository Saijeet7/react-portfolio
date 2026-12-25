"""Generate Saijeet Upadhyay company-ready PDF CV."""

from pathlib import Path
from fpdf import FPDF
from fpdf.enums import XPos, YPos

OUT = Path(__file__).resolve().parents[1] / "public" / "files" / "Saijeet-Upadhyay-Resume.pdf"

ACCENT = (194, 65, 12)
INK = (22, 26, 32)
MUTED = (90, 98, 110)
LINK = (30, 90, 160)
RULE = (210, 214, 220)


class CV(FPDF):
    """A4 CV; designed to fit on one page, so no page footer."""


def clean(text: str) -> str:
    return (
        text.replace("—", "-")
        .replace("–", "-")
        .replace("·", "|")
        .replace("’", "'")
        .replace("‘", "'")
        .replace("“", '"')
        .replace("”", '"')
        .replace("&", "and")
        .encode("latin-1", "replace")
        .decode("latin-1")
    )


def section(pdf: CV, title: str) -> None:
    pdf.ln(0.9)
    pdf.set_font("Helvetica", "B", 10.5)
    pdf.set_text_color(*ACCENT)
    pdf.cell(0, 5.5, title.upper(), new_x=XPos.LMARGIN, new_y=YPos.NEXT)
    pdf.set_draw_color(*RULE)
    pdf.set_line_width(0.4)
    y = pdf.get_y()
    pdf.line(pdf.l_margin, y, pdf.w - pdf.r_margin, y)
    pdf.ln(1.6)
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
    pdf.multi_cell(0, 4.15, clean(text), new_x=XPos.LMARGIN, new_y=YPos.NEXT)


def bullet(pdf: CV, text: str) -> None:
    pdf.set_x(pdf.l_margin)
    pdf.set_font("Helvetica", "", 9)
    pdf.set_text_color(*INK)
    indent = 5
    usable = pdf.w - pdf.l_margin - pdf.r_margin - indent
    pdf.cell(indent, 4.15, "-")
    pdf.multi_cell(usable, 4.15, clean(text), new_x=XPos.LMARGIN, new_y=YPos.NEXT)


def linked_cell(
    pdf: CV,
    text: str,
    url: str | None = None,
    *,
    bold: bool = False,
    underline: bool = False,
    size: int = 9,
    color: tuple[int, int, int] = INK,
    h: float = 4.5,
    ln: bool = False,
) -> None:
    style = ""
    if bold:
        style += "B"
    if underline or url:
        style += "U"
    pdf.set_font("Helvetica", style or "", size)
    pdf.set_text_color(*(LINK if url else color))
    pdf.cell(
        pdf.get_string_width(clean(text)) + 0.8,
        h,
        clean(text),
        link=url or "",
        new_x=XPos.RIGHT if not ln else XPos.LMARGIN,
        new_y=YPos.TOP if not ln else YPos.NEXT,
    )


def separator(pdf: CV) -> None:
    pdf.set_font("Helvetica", "", 9)
    pdf.set_text_color(*MUTED)
    pdf.cell(pdf.get_string_width("  |  "), 4.5, "  |  ")


def contact_header(pdf: CV) -> None:
    pdf.set_font("Helvetica", "", 9)
    pdf.set_text_color(*MUTED)
    pdf.cell(pdf.get_string_width("Kathmandu, Nepal  |  "), 4.5, "Kathmandu, Nepal  |  ")
    linked_cell(pdf, "saijeet2022@gmail.com", "mailto:saijeet2022@gmail.com", color=MUTED)
    separator(pdf)
    linked_cell(pdf, "saijeet.com", "https://saijeet.com", color=MUTED)
    separator(pdf)

    linked_cell(
        pdf,
        "LinkedIn",
        "https://www.linkedin.com/in/saijeet-upadhyay-370b111a1/",
        color=MUTED,
    )
    separator(pdf)
    linked_cell(pdf, "GitHub", "https://github.com/Saijeet7", color=MUTED, ln=True)
    pdf.set_text_color(*INK)


def project_entry(pdf: CV, title: str, detail: str, url: str | None = None) -> None:
    """One line per project: linked title, then the role in muted text."""
    pdf.set_x(pdf.l_margin)
    if url:
        linked_cell(pdf, title, url, bold=True, size=9, h=4.1)
    else:
        pdf.set_font("Helvetica", "B", 9)
        pdf.set_text_color(*INK)
        pdf.cell(pdf.get_string_width(clean(title)) + 0.8, 4.8, clean(title))
    pdf.set_font("Helvetica", "", 9)
    pdf.set_text_color(*MUTED)
    pdf.cell(0, 4.1, clean(f"  -  {detail}"), new_x=XPos.LMARGIN, new_y=YPos.NEXT)
    pdf.set_text_color(*INK)


def build() -> None:
    pdf = CV(format="A4", unit="mm")
    pdf.set_auto_page_break(auto=True, margin=6)
    pdf.set_margins(16, 8, 16)
    pdf.add_page()

    pdf.set_font("Helvetica", "B", 20)
    pdf.set_text_color(*INK)
    pdf.cell(0, 9, "Saijeet Upadhyay", new_x=XPos.LMARGIN, new_y=YPos.NEXT)

    pdf.set_font("Helvetica", "B", 11)
    pdf.set_text_color(*ACCENT)
    pdf.cell(
        0,
        6,
        "Senior Frontend Developer and Project Lead",
        new_x=XPos.LMARGIN,
        new_y=YPos.NEXT,
    )

    contact_header(pdf)

    section(pdf, "Summary")
    body(
        pdf,
        "Senior frontend developer at Last Door in Kathmandu. Over four years I've worked on "
        "more than 50 websites for travel companies, schools and agencies in Nepal, Hong Kong, "
        "the US and Australia. Most are custom WordPress themes (ACF, custom post types, vanilla "
        "JavaScript and SCSS); some are React. On many of them I've also been the project lead, "
        "from scoping and client communication through launch. These days I "
        "also work on web apps and products, on the backend with PHP and Laravel, and with AI tools like Cursor and Claude.",
    )

    section(pdf, "Experience")

    job_header(pdf, "Senior Frontend Developer and Project Lead", "2024 - Present")
    company_line(pdf, "Last Door", "Full-time  |  Kathmandu, remote")
    body(
        pdf,
        "Lead frontend work and delivery on client websites, from scoping through launch and later updates.",
    )
    for item in [
        "Designed and built sherpatashi.com from scratch",
        "Project lead on Discovery World Trekking, Nepal Alternative Treks, Himalaya Trip, "
        "Capstone Debate, Wild Yak Journeys, Nepal River Runner and Nature Excursion",
        "Development lead on filminnepal.com",
        "Moved the Idealaya and Last Door agency sites from Gatsby to React",
        "Frontend for a confidential enterprise platform that loads, transforms and syncs asset data",
        "White-label and contract builds for clients in the US and Australia",
        "On-page and off-page SEO for six of the sites listed below",
    ]:
        bullet(pdf, item)
    pdf.ln(1)

    job_header(pdf, "Web Developer", "Sep 2022 - 2023")
    company_line(pdf, "Last Door", "Full-time  |  Kathmandu, remote")
    body(
        pdf,
        "Built page modules and full sites in HTML, SCSS and JavaScript on custom WordPress "
        "themes, with ACF, custom post types and Gravity Forms on the backend. Worked on "
        "accessibility (WCAG and ADA) and site performance, and built almost all of the "
        "frontend for travelmaxguide.com.",
    )
    pdf.ln(1)

    job_header(pdf, "Web Developer Intern", "Jun - Aug 2022")
    company_line(pdf, "Last Door", "Internship  |  Nepal, hybrid")
    body(
        pdf,
        "Built page modules in HTML, SCSS and JavaScript and handled content migration on client sites.",
    )

    section(pdf, "Selected Projects")
    projects = [
        ("Brawnberry (2026)", "Own product: workout and food web app", "https://brawnberry.vercel.app/"),
        ("Noteloft (2026)", "Own product: notes web app that works offline", "https://noteloft.vercel.app/"),
        ("Sherpa Tashi (2026)", "Design, development and SEO", "https://sherpatashi.com/"),
        ("Discovery World Trekking (since 2024)", "Project lead and SEO", "https://www.discoveryworldtrekking.com/"),
        ("Capstone Debate (since 2024)", "Project lead and frontend", "https://capstonedebate.com/"),
        ("Wild Yak Journeys (since 2024)", "Project lead and frontend", "https://wildyakjourneys.com/"),
        ("Wild Yak Expeditions (2026)", "Frontend developer, trip pages in three languages", "https://wildyakexpeditions.com/"),
        ("Film in Nepal (since 2024)", "Development lead", "https://filminnepal.com/"),
        ("Nepal River Runner (2025)", "Project lead, frontend and SEO", "https://nepalriverrunner.com/"),
        ("Nature Excursion (2025)", "Project lead and SEO", "https://natureexcursion.com/"),
        ("Nepal Alternative Treks (2023)", "Frontend lead, project lead and SEO", "https://nepalalternativetreks.com/"),
        ("Himalaya Trip (2023)", "Project lead, frontend lead and SEO", "https://himalayatrip.com/"),
        ("Idealaya (since 2024)", "Gatsby to React migration", "https://idealaya.com/"),
        ("Last Door Solutions (since 2024)", "Gatsby to React migration", "https://lastdoorsolutions.com/"),
        ("Travel Max Guide (2022)", "Frontend developer", "https://travelmaxguide.com/"),
    ]
    for title, detail, url in projects:
        project_entry(pdf, title, detail, url)

    section(pdf, "Skills")
    skills = [
        ("Frontend", "HTML, CSS and SCSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS, styled-components"),
        ("WordPress", "Custom themes, ACF Pro, custom post types, Gutenberg blocks, Gravity Forms"),
        ("Practice", "Figma to code, responsive layout, accessibility (WCAG), performance, email templates, SEO"),
        ("Backend", "PHP, Laravel, Firebase"),
        ("AI", "Cursor, Claude, Claude Code, prompting, AI-assisted development"),
        ("Delivery and tools", "Project management, client communication, Git, Basecamp, Slack, Microsoft Azure"),
    ]
    for label, values in skills:
        pdf.set_x(pdf.l_margin)
        pdf.set_font("Helvetica", "B", 9)
        pdf.set_text_color(*INK)
        pdf.cell(34, 4.2, clean(label + ":"))
        pdf.set_font("Helvetica", "", 9)
        pdf.set_text_color(*MUTED)
        usable = pdf.w - pdf.l_margin - pdf.r_margin - 34
        pdf.multi_cell(usable, 4.2, clean(values), new_x=XPos.LMARGIN, new_y=YPos.NEXT)
        pdf.set_text_color(*INK)

    section(pdf, "Education")
    job_header(pdf, "Bachelor's degree, Information Technology", "2020 - 2022")
    company_line(pdf, "University of Wolverhampton", "Graduated")

    section(pdf, "Certifications")
    bullet(pdf, "Claude Code in action, and Claude Code 101 - Claude Academy, Anthropic (Dec 2026)")
    bullet(pdf, "The Complete JavaScript Course 2025: From Zero to Expert! - Udemy (May 2026)")
    bullet(pdf, "Django with React | An Ecommerce Website - Udemy (Jul 2022)")

    OUT.parent.mkdir(parents=True, exist_ok=True)
    pdf.output(str(OUT))
    print(f"Wrote {OUT} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    build()
