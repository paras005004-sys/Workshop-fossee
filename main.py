from nicegui import ui, app

# Serve static files matching Vite's setup (public folder)
app.add_static_files('/public', 'public')

# In nicegui, to include raw CSS on all pages, we can read it and inject or add it globally via head logic
with open('src/styles.css', 'r', encoding='utf-8') as format_file:
    raw_css = format_file.read()

# Mocking the DEMO_USER state globally
DEMO_USER = {
    "id": 1,
    "first_name": "Arjun",
    "last_name": "Sharma",
    "email": "arjun.sharma@iitb.ac.in",
    "full_name": "Arjun Sharma",
    "group": "coordinator",
}

# Layout Wrapper matching App.jsx layout
def site_layout():
    # Set mock user if not exists
    if not app.storage.user.get("id"):
        app.storage.user.update(DEMO_USER)

    # Inject pure CSS
    ui.add_head_html(f"<style>{raw_css}</style>")
    ui.add_head_html('<meta name="viewport" content="width=device-width, initial-scale=1.0">')

    # Basic UI wrapping container mimicking `<div className="app">`
    with ui.element('div').classes('app'):
        # Placeholder for Navbar
        with ui.element('nav').classes('navbar'):
            with ui.element('span').classes('navbar-brand') as brand_span:
                ui.image('/public/fossee-logo.png').style('height: 32px; display: block; margin-bottom: 2px;')
                ui.html(content='<span>Workshops</span>', sanitize=False)
        
        # Main content area
        with ui.element('main').classes('main-content') as main_content:
            pass # We will return this container so pages can write into it
        
        # Placeholder for Footer
        with ui.element('footer').classes('site-footer'):
            with ui.element('div').classes('footer-bottom'):
                ui.html(content='<span class="footer-legal">© 2026 FOSSEE, IIT Bombay · Ministry of Education, Govt. of India</span>', sanitize=False)

    return main_content

@ui.page('/')
def home_page():
    # Setup layout
    content_area = site_layout()
    with content_area:
        ui.label('FOSSEE Python UI Migration (NiceGUI)').classes('page-title')
        ui.label('Welcome to the pure Python interface replacement!').classes('page-subtitle')

ui.run(title="FOSSEE Workshops", port=8080, storage_secret="fossee_secret_token")