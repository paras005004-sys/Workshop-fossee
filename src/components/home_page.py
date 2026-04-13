import uix

def icon_books():
    return uix.html.svg(
        width="22",
        height="22",
        viewBox="0 0 24 24",
        fill="none",
        stroke="currentColor",
        strokeWidth="1.8",
        strokeLinecap="round",
        strokeLinejoin="round",
        children=[
            uix.html.path(d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"),
            uix.html.path(d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z")
        ]
    )

def icon_pen_edit():
    return uix.html.svg(
        width="22",
        height="22",
        viewBox="0 0 24 24",
        fill="none",
        stroke="currentColor",
        strokeWidth="1.8",
        strokeLinecap="round",
        strokeLinejoin="round",
        children=[
            uix.html.path(d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"),
            uix.html.path(d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z")
        ]
    )

def icon_bar_chart():
    return uix.html.svg(
        width="22",
        height="22",
        viewBox="0 0 24 24",
        fill="none",
        stroke="currentColor",
        strokeWidth="1.8",
        strokeLinecap="round",
        strokeLinejoin="round",
        children=[
            uix.html.line(x1="18", y1="20", x2="18", y2="10"),
            uix.html.line(x1="12", y1="20", x2="12", y2="4"),
            uix.html.line(x1="6", y1="20", x2="6", y2="14"),
            uix.html.line(x1="2", y1="20", x2="22", y2="20")
        ]
    )

def icon_calendar():
    return uix.html.svg(
        width="22",
        height="22",
        viewBox="0 0 24 24",
        fill="none",
        stroke="currentColor",
        strokeWidth="1.8",
        strokeLinecap="round",
        strokeLinejoin="round",
        children=[
            uix.html.rect(x="3", y="4", width="18", height="18", rx="2", ry="2"),
            uix.html.line(x1="16", y1="2", x2="16", y2="6"),
            uix.html.line(x1="8", y1="2", x2="8", y2="6"),
            uix.html.line(x1="3", y1="10", x2="21", y2="10")
        ]
    )

def icon_unlock():
    return uix.html.svg(
        width="22",
        height="22",
        viewBox="0 0 24 24",
        fill="none",
        stroke="currentColor",
        strokeWidth="1.8",
        strokeLinecap="round",
        strokeLinejoin="round",
        children=[
            uix.html.rect(x="3", y="11", width="18", height="11", rx="2", ry="2"),
            uix.html.path(d="M7 11V7a5 5 0 0 1 9.9-1")
        ]
    )

def icon_building():
    return uix.html.svg(
        width="22",
        height="22",
        viewBox="0 0 24 24",
        fill="none",
        stroke="currentColor",
        strokeWidth="1.8",
        strokeLinecap="round",
        strokeLinejoin="round",
        children=[
            uix.html.rect(x="1", y="3", width="15", height="18"),
            uix.html.path(d="M16 8h4l3 3v10h-7V8z"),
            uix.html.line(x1="5", y1="8", x2="5", y2="8.01"),
            uix.html.line(x1="9", y1="8", x2="9", y2="8.01"),
            uix.html.line(x1="5", y1="12", x2="5", y2="12.01"),
            uix.html.line(x1="9", y1="12", x2="9", y2="12.01"),
            uix.html.line(x1="5", y1="16", x2="5", y2="16.01"),
            uix.html.line(x1="9", y1="16", x2="9", y2="16.01")
        ]
    )

def home_page(user, navigate, show_toast):
    cards = [
        {
            "icon": icon_books(),
            "color": "#2563eb",
            "bg": "#eff6ff",
            "title": "Browse Workshop Types",
            "desc": "Explore Python, Scilab, DWSIM and more FOSSEE workshops available for your institute.",
            "action": lambda: navigate("workshop-types"),
        },
        {
            "icon": icon_pen_edit(),
            "color": "#059669",
            "bg": "#f0fdf4",
            "title": "Propose a Workshop",
            "desc": "Request a hands-on FOSSEE workshop at your institution on a date that suits you.",
            "action": lambda: navigate("propose-workshop") if user else lambda: navigate("login"),
        },
        {
            "icon": icon_bar_chart(),
            "color": "#d97706",
            "bg": "#fffbeb",
            "title": "View Statistics",
            "desc": "See workshop activity across India — filter by state, type, or date range.",
            "action": lambda: navigate("statistics"),
        },
        {
            "icon": icon_calendar(),
            "color": "#7c3aed",
            "bg": "#f5f3ff",
            "title": "Track Your Workshops",
            "desc": "Check the status of workshops you've proposed or are conducting as an instructor.",
            "action": lambda: navigate("workshop-status") if user else lambda: navigate("login"),
        },
        {
            "icon": icon_unlock(),
            "color": "#0891b2",
            "bg": "#ecfeff",
            "title": "Free & Open Source",
            "desc": "All FOSSEE workshops are completely free. No registration fees, no hidden costs.",
            "action": None,
        },
        {
            "icon": icon_building(),
            "color": "#be185d",
            "bg": "#fdf2f8",
            "title": "IIT Bombay Initiative",
            "desc": "Backed by Ministry of Education, Govt. of India under the National Mission on Education.",
            "action": None,
        },
    ]

    stats = [
        {"num": "2,400+", "label": "Workshops Conducted"},
        {"num": "28", "label": "States Covered"},
        {"num": "1,800+", "label": "Institutions"},
        {"num": "70,000+", "label": "Participants"},
    ]

    workshop_types = ["Python", "Scilab", "DWSIM", "eSim", "OpenFOAM", "Advanced Python", "OSDAG"]

    return uix.html.div(
        children=[
            # Hero section
            uix.html.div(
                className="hero",
                children=[
                    uix.html.div(className="hero-bg-grid"),
                    uix.html.div(className="hero-glow-1"),
                    uix.html.div(className="hero-glow-2"),
                    uix.html.div(
                        className="hero-inner",
                        children=[
                            uix.html.div(
                                className="hero-eyebrow",
                                children=[
                                    uix.html.span(className="hero-eyebrow-dot"),
                                    " IIT Bombay · FOSSEE Initiative"
                                ]
                            ),
                            uix.html.h1(
                                children=[
                                    "Free & Open Source",
                                    uix.html.br(),
                                    uix.html.em("Software for Education")
                                ]
                            ),
                            uix.html.p(
                                "Enabling engineering colleges across India with hands-on workshops on Python, Scilab, DWSIM, OpenFOAM, and more — completely free of cost."
                            ),
                            uix.html.div(
                                className="hero-cta",
                                children=[
                                    uix.html.button(
                                        className="btn btn-accent btn-lg",
                                        on_click=lambda: navigate("workshop-types"),
                                        children=["Explore Workshops →"]
                                    ),
                                    uix.html.button(
                                        className="btn btn-lg hero-btn-ghost",
                                        on_click=lambda: navigate("register"),
                                        children=["Register as Coordinator"]
                                    ) if not user else None
                                ]
                            )
                        ]
                    )
                ]
            ),
            # Cards section
            uix.html.div(
                className="section",
                children=[
                    uix.html.div(
                        className="container",
                        children=[
                            uix.html.h2("What would you like to do?"),
                            uix.html.div(
                                className="cards-grid",
                                children=[
                                    uix.html.div(
                                        className="card",
                                        style={"border-left-color": card["color"], "background-color": card["bg"]},
                                        children=[
                                            uix.html.div(
                                                className="card-icon",
                                                style={"color": card["color"]},
                                                children=[card["icon"]]
                                            ),
                                            uix.html.h3(card["title"]),
                                            uix.html.p(card["desc"]),
                                            uix.html.button(
                                                className="btn btn-sm",
                                                on_click=card["action"],
                                                children=["Learn More →"]
                                            ) if card["action"] else None
                                        ]
                                    ) for card in cards
                                ]
                            )
                        ]
                    )
                ]
            ),
            # Stats section
            uix.html.div(
                className="section section-alt",
                children=[
                    uix.html.div(
                        className="container",
                        children=[
                            uix.html.h2("FOSSEE Impact"),
                            uix.html.div(
                                className="stats-grid",
                                children=[
                                    uix.html.div(
                                        className="stat",
                                        children=[
                                            uix.html.div(className="stat-num", children=[stat["num"]]),
                                            uix.html.div(className="stat-label", children=[stat["label"]])
                                        ]
                                    ) for stat in stats
                                ]
                            )
                        ]
                    )
                ]
            ),
            # Workshop types
            uix.html.div(
                className="section",
                children=[
                    uix.html.div(
                        className="container",
                        children=[
                            uix.html.h2("Available Workshop Types"),
                            uix.html.div(
                                className="workshop-types",
                                children=[
                                    uix.html.span(
                                        className="workshop-type-tag",
                                        children=[wt]
                                    ) for wt in workshop_types
                                ]
                            ),
                            uix.html.div(
                                className="text-center",
                                children=[
                                    uix.html.button(
                                        className="btn btn-accent",
                                        on_click=lambda: navigate("workshop-types"),
                                        children=["View All Workshops →"]
                                    )
                                ]
                            )
                        ]
                    )
                ]
            )
        ]
    )