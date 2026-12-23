{
  const pos = document.getElementById('vkPos'),
    m = document.getElementById('vkMetroF'),
    sync = () => (m.hidden = pos.value !== 'oper');
  pos.addEventListener('change', sync);
  document.querySelectorAll('[data-vk]').forEach(a =>
    a.addEventListener('click', () => {
      pos.value = a.dataset.vk;
      sync();
    }),
  );
}
