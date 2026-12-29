(() => {
  'use strict';
  const printNow = () => window.print();
  document.getElementById('print-btn')?.addEventListener('click', printNow);
  document.getElementById('fab-print-btn')?.addEventListener('click', printNow);
})();
