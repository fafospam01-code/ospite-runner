<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Ospite Runner</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }

    body {
      width: 280px;
      font-family: 'Georgia', serif;
      background: #0f1923;
      color: #e8dcc8;
      overflow: hidden;
    }

    .header {
      background: linear-gradient(135deg, #1a2e3d 0%, #0f1923 100%);
      padding: 18px 20px 14px;
      border-bottom: 1px solid #2a4a5a;
      position: relative;
    }

    .header::after {
      content: '';
      position: absolute;
      bottom: 0; left: 20px; right: 20px;
      height: 1px;
      background: linear-gradient(90deg, transparent, #4a9aba, transparent);
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .logo-icon {
      width: 32px;
      height: 32px;
      background: linear-gradient(135deg, #4a9aba, #2a6a8a);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      box-shadow: 0 2px 8px rgba(74,154,186,0.3);
    }

    .logo-text {
      font-size: 15px;
      font-weight: bold;
      letter-spacing: 0.5px;
      color: #c8dce8;
    }

    .logo-sub {
      font-size: 10px;
      color: #6a8a9a;
      font-family: monospace;
      letter-spacing: 1px;
      text-transform: uppercase;
      margin-top: 1px;
    }

    .body {
      padding: 18px 20px;
    }

    .status-box {
      background: #162028;
      border: 1px solid #2a3a4a;
      border-radius: 8px;
      padding: 12px 14px;
      margin-bottom: 16px;
      min-height: 54px;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .status-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #3a5a6a;
      flex-shrink: 0;
      transition: all 0.3s ease;
    }

    .status-dot.ready   { background: #4a9aba; box-shadow: 0 0 6px rgba(74,154,186,0.6); }
    .status-dot.running { background: #f0a030; box-shadow: 0 0 6px rgba(240,160,48,0.6); animation: pulse 0.8s infinite; }
    .status-dot.success { background: #4ab870; box-shadow: 0 0 6px rgba(74,184,112,0.6); }
    .status-dot.error   { background: #c84a4a; box-shadow: 0 0 6px rgba(200,74,74,0.6); }

    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.4; }
    }

    .status-text {
      font-size: 12px;
      color: #8aacbc;
      line-height: 1.4;
      font-family: monospace;
    }

    .btn-run {
      width: 100%;
      padding: 14px;
      background: linear-gradient(135deg, #1e4a6a 0%, #2a6a9a 50%, #1e4a6a 100%);
      background-size: 200% 100%;
      border: 1px solid #3a7aaa;
      border-radius: 10px;
      color: #c8e8f8;
      font-size: 15px;
      font-family: 'Georgia', serif;
      font-weight: bold;
      letter-spacing: 1px;
      cursor: pointer;
      transition: all 0.2s ease;
      position: relative;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }

    .btn-run:hover {
      background-position: 100% 0;
      border-color: #5a9aca;
      box-shadow: 0 4px 16px rgba(74,154,186,0.25);
      transform: translateY(-1px);
    }

    .btn-run:active {
      transform: translateY(1px);
      box-shadow: none;
    }

    .btn-run:disabled {
      opacity: 0.5;
      cursor: not-allowed;
      transform: none;
    }

    .btn-run .icon { font-size: 18px; }

    .hint {
      margin-top: 14px;
      font-size: 10px;
      color: #4a6a7a;
      text-align: center;
      font-family: monospace;
      letter-spacing: 0.5px;
      line-height: 1.5;
    }

    .hint a {
      color: #4a9aba;
      text-decoration: none;
    }

    .divider {
      height: 1px;
      background: linear-gradient(90deg, transparent, #2a4a5a, transparent);
      margin: 14px 0;
    }

    .site-badge {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      font-size: 9px;
      color: #3a5a6a;
      font-family: monospace;
    }

    .site-badge::before, .site-badge::after {
      content: '';
      height: 1px;
      width: 30px;
      background: #2a4a5a;
    }
  </style>
</head>
<body>
  <div class="header">
    <div class="logo">
      <div class="logo-icon">🏨</div>
      <div>
        <div class="logo-text">Ospite Runner</div>
        <div class="logo-sub">Regione Veneto · Flussi Turistici</div>
      </div>
    </div>
  </div>

  <div class="body">
    <div class="status-box">
      <div class="status-dot" id="dot"></div>
      <div class="status-text" id="status">Premi il pulsante per eseguire il codice dagli appunti.</div>
    </div>

    <button class="btn-run" id="btnRun">
      <span class="icon">▶</span>
      ESEGUI DALLA CLIPBOARD
    </button>

    <div class="divider"></div>

    <div class="site-badge">flussituristici.regione.veneto.it</div>

    <div class="hint">
      Copia il codice JS da Claude →<br>
      Torna sul form → tocca questo pulsante
    </div>
  </div>

  <script src="popup.js"></script>
</body>
</html>
