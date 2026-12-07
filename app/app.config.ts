export default defineAppConfig({
  colorMode: true,
  colorModeInitialValue: 'auto',
  seo: { siteName: 'Документация Битрикс24 UI' },
  header: {
    title: 'Битрикс24 UI',
    shortTitle: 'B24 UI',
    logo: { light: '', dark: '', alt: 'Битрикс24 UI' },
    to: '/', search: true, colorMode: true,
    links: [{ icon: 'i-bx24-social-github', 'aria-label': 'GitHub', to: 'https://github.com/bx-shef/b24-ui-template-docs', target: '_blank' }]
  },
  toc: {
    title: 'Содержание',
    bottom: {
      title: 'Ресурсы',
      edit: 'https://github.com/bx-shef/b24-ui-template-docs/edit/main/content',
      links: [{ icon: 'i-bx24-outline-favorite', label: 'Оценить на GitHub', to: 'https://github.com/bx-shef/b24-ui', target: '_blank' }, { icon: 'i-bx24-crm-book-open', label: 'Библиотека UI', to: 'https://b24-ui.bx-shef.by/', target: '_blank' }]
    }
  },
  footer: {
    credits: 'Битрикс24 UI · Документация',
    colorMode: false,
    links: [{ label: 'JS SDK', to: 'https://b24-js-sdk.bx-shef.by/' }, { label: 'Иконки', to: 'https://b24-icons.bx-shef.by/' }]
  }
})
