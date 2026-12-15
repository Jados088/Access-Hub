
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard | AccessHub</title>
    <link rel="stylesheet" href="css/style.css">
    <script src="js/script.js" defer></script>
</head>
<body class="dashboard-page">

    <aside class="sidebar">
        <a href="index.html" class="brand">
            <span class="brand-icon">A</span>
            <span>Access<span class="brand-highlight">Hub</span></span>
        </a>

        <div class="sidebar-label">MENU</div>

        <nav class="sidebar-nav">
            <a href="index.html" class="nav-link active">
                <span>⌂</span> Overview
            </a>
            <a href="#account" class="nav-link">
                <span>♙</span> My Account
            </a>
            <a href="#security" class="nav-link">
                <span>◇</span> Security
            </a>
        </nav>

        <div class="sidebar-bottom">
            <div class="sidebar-profile">
                <div class="avatar" id="sidebarAvatar">U</div>
                <div class="profile-details">
                    <strong id="sidebarName">User</strong>
                    <small>Member</small>
                </div>
            </div>

            <button id="logoutButton" class="logout-button">
                <span>↪</span> Sign Out
            </button>
        </div>
    </aside>

    <main class="dashboard-main">
        <header class="topbar">
            <div>
                <span class="eyebrow">YOUR PERSONAL SPACE</span>
                <h2>Dashboard</h2>
            </div>

            <div class="topbar-user">
                <div class="status-dot"></div>
                <span>Online</span>
                <div class="avatar" id="topAvatar">U</div>
            </div>
        </header>

        <section class="welcome-banner">
            <div class="welcome-content">
                <span class="welcome-tag">ACCESSHUB MEMBER</span>
                <h1>Welcome back, <span id="welcomeName">User</span>!</h1>
                <p>Your account is ready. Manage your personal information
                   and enjoy your AccessHub experience.</p>
            </div>
            <div class="welcome-decoration">A</div>
        </section>

        <section class="section-heading">
            <div>
                <h2>Account Overview</h2>
                <p>Here's a quick look at your account.</p>
            </div>
        </section>

        <section class="stats-grid">
            <article class="stat-card">
                <div class="stat-icon purple">♙</div>
                <span>Account Status</span>
                <h3>Active</h3>
                <small>Your account is ready to use</small>
            </article>

            <article class="stat-card">
                <div class="stat-icon blue">✓</div>
                <span>Authentication</span>
                <h3>Verified</h3>
                <small>You are successfully signed in</small>
            </article>

            <article class="stat-card">
                <div class="stat-icon green">◇</div>
                <span>Membership</span>
                <h3>Standard</h3>
                <small>AccessHub member account</small>
            </article>
        </section>

        <section class="account-card" id="account">
            <div class="section-heading">
                <div>
                    <h2>Personal Information</h2>
                    <p>Your registered account details.</p>
                </div>
                <span class="account-badge">Active Account</span>
            </div>

            <div class="account-info">
                <div class="info-item">
                    <span>FULL NAME</span>
                    <strong id="accountName">Loading...</strong>
                </div>

                <div class="info-item">
                    <span>EMAIL ADDRESS</span>
                    <strong id="accountEmail">Loading...</strong>
                </div>

                <div class="info-item">
                    <span>ACCOUNT TYPE</span>
                    <strong>Standard User</strong>
                </div>
            </div>
        </section>

        <footer class="dashboard-footer">
            <span>© 2026 AccessHub</span>
            <span>Simple. Secure. Connected.</span>
            <span>Designed by JadosIT</span>
        </footer>
    </main>

</body>
</html>

