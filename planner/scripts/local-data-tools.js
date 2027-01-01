/* Back up and restore local data */
(() => {
  const KEY = parent.APP_KEY || 'homeGym_v2';
  const mount = () => {
    const host = document.getElementById('pf');
    if (!host || host.querySelector('#localDataTools')) return;
    const box = document.createElement('section');
    box.className = 'data-tools';
    box.id = 'localDataTools';
    box.innerHTML = `<h3>Local data & backups</h3>
   <p>Your plan and workout history stay in this browser on this computer. Export a backup before changing browsers or clearing browser data.</p>
   <div class="data-actions">
    <button class="btn p" type="button" id="exportGymData">Export backup</button>
    <button class="btn" type="button" id="importGymData">Restore backup</button>
    <input id="gymBackupFile" type="file" accept="application/json,.json" hidden>
   </div><div class="data-status" id="gymDataStatus" role="status" aria-live="polite"></div>`;
    host.appendChild(box);
    const status = box.querySelector('#gymDataStatus');
    box.querySelector('#exportGymData').addEventListener('click', () => {
      try {
        const raw = localStorage.getItem(KEY);
        if (!raw) {
          status.textContent = 'No saved plan data found in this browser yet.';
          return;
        }
        const data = JSON.parse(raw);
        const blob = new Blob(
          [
            JSON.stringify(
              { app: 'Home Gym Dashboard', version: 1, exportedAt: new Date().toISOString(), data },
              null,
              2,
            ),
          ],
          { type: 'application/json' },
        );
        const url = URL.createObjectURL(blob),
          a = document.createElement('a');
        a.href = url;
        a.download = 'home-gym-backup-' + new Date().toISOString().slice(0, 10) + '.json';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        status.textContent = 'Backup exported successfully.';
      } catch (e) {
        status.textContent = 'Could not export data. Check browser storage permissions.';
      }
    });
    const file = box.querySelector('#gymBackupFile');
    box.querySelector('#importGymData').addEventListener('click', () => file.click());
    file.addEventListener('change', async () => {
      const f = file.files && file.files[0];
      if (!f) return;
      try {
        const parsed = JSON.parse(await f.text());
        const data = parsed && parsed.data ? parsed.data : parsed;
        if (
          !data ||
          typeof data !== 'object' ||
          Array.isArray(data) ||
          !('weeks' in data) ||
          !('start' in data)
        ) {
          status.textContent = 'This file does not look like a valid Home Gym backup.';
          file.value = '';
          return;
        }
        const current = localStorage.getItem(KEY);
        if (current) {
          const backup = new Blob([current], { type: 'application/json' }),
            u = URL.createObjectURL(backup),
            a = document.createElement('a');
          a.href = u;
          a.download = 'home-gym-before-restore-' + new Date().toISOString().slice(0, 10) + '.json';
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(u), 1000);
        }
        localStorage.setItem(KEY, JSON.stringify(data));
        status.textContent = 'Backup restored. Reloading your dashboard…';
        setTimeout(() => location.reload(), 700);
      } catch (e) {
        status.textContent = 'Could not read this backup. Your current data has not been changed.';
      }
      file.value = '';
    });
  };
  const start = () => {
    mount();
    const target = document.getElementById('pf');
    if (target) {
      new MutationObserver(mount).observe(target, { childList: true, subtree: true });
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
  setTimeout(mount, 500);
  setTimeout(mount, 1500);
})();
