hexo.extend.helper.register("catalog_list", function (type) {
  const root = hexo.config.root || "/";
  let html = ``;
  hexo.locals.get(type).map(function (item) {
    html += `
    <div class="catalog-list-item" id="${root}${item.path}">
      <a href="${root}${item.path}">
        ${item.name}
      </a>
    </div>
    `;
  });
  return html;
});
