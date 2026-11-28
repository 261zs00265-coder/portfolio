
const tabs = document.querySelectorAll(".tab");
const contents = document.querySelectorAll(".tab-content");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {

    // すべてのタブからactiveを外す
    tabs.forEach(t => {
      t.classList.remove("active");
    });

    // すべてのコンテンツを非表示にする
    contents.forEach(content => {
      content.classList.remove("active");
    });

    // クリックされたタブを選択状態にする
    tab.classList.add("active");

    // 対応するコンテンツを表示する
    const target = document.getElementById(tab.dataset.tab);
    target.classList.add("active");

  });
});
