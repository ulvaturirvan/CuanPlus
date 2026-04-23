# **App Name**: CuanPlus

## Core Features:

- Landing Page & Google Auth: A modern landing page with a compelling headline, sub-headline, and a 'Login with Google' primary call-to-action for streamlined user authentication.
- Financial Dashboard Overview: Display key financial metrics such as 'Total Saldo', 'Pemasukan', and 'Pengeluaran' in a clear card format, using 'id-ID' currency formatting.
- AI Smart Transaction Input: A text area where users can input transactions in natural language (e.g., 'Makan siang 50rb'), which an AI tool processes into structured data like amount, category, type, and note.
- Financial Health Score Visualizer: Visualize the user's 'Financial Health Score' (0-100) using a stylized circular progress bar for an at-a-glance financial overview.
- Firestore Data Management: Persistent storage for user profiles, transaction records, and budget allocations within dedicated Firestore collections.
- Robust Stability & Error Handling: Implement global error boundaries for client-side exceptions and wrap all Firebase interactions in try...catch blocks to enhance application stability and provide graceful degradation.
- Empty State Management: Display intuitive 'Belum ada transaksi' messages or similar prompts when Firestore collections are empty, guiding the user.

## Style Guidelines:

- Primary color: Emerald Green (#2ECC71). This hue, reminiscent of growth and vitality, will be used for primary actions, success indicators, and elements related to financial progress.
- Secondary color: Navy Blue (#2C3E50). A deep, professional blue providing stability and contrast, suitable for layout components, headers, and structural elements.
- Background color: A subtle, clean off-white (#FAFAFA). This choice ensures clarity and optimal readability for main content areas, providing an unobtrusive canvas for financial data.
- Body and headline font: 'Plus Jakarta Sans' (sans-serif) for all textual elements. This choice reflects a modern, clean, and legible aesthetic across the application. Note: currently only Google Fonts are supported.
- Use simple, modern icons from the 'lucide-react' library to maintain a clean aesthetic and ensure clarity across the interface.
- A clean, mobile-responsive layout featuring a prominent hero section on the landing page and a dashboard structured with clear, information-rich cards for financial overviews.
- Subtle loading animations, such as a spinner for the AI processing button, will provide engaging user feedback during interactive processes.