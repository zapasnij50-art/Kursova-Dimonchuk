// Контент для кожної вкладки
const tabsData = {
  description: `
    <div class="tab-content">
      <p>WordPress — це гнучка та потужна система керування контентом, яка дозволяє створювати сайти будь-якої складності: від простого блогу до повноцінного інтернет-магазину.</p>
      <p>На курсі ти навчишся працювати з темами, плагінами, редактором блоків, SEO та підготовкою сайту до публікації.</p>
      <p>Курс підходить і для новачків, і для тих, хто хоче розширити свої навички у веб-розробці.</p>
    </div>
  `,
  instructor: `
    <div class="tab-content">
      <h3>Інструктор курсу</h3>

      <div class="instructor-box">
        <img src="../image/course_details/teacher.png" alt="Instructor photo" class="instructor-photo">

        <div>
          <h4>Іван Почанін</h4>
          <p>Веб-розробник з 7+ роками комерційного досвіду.</p>
          <p>Спеціалізується на WordPress, кастомних темах, Page Builder'ах та оптимізації сайтів.</p>
          <p>Автор понад 15 навчальних програм і ментор 300+ студентів.</p>
        </div>
      </div>
    </div>
  `,
  sections: `
    <div class="tab-content">
      <h3>Програма курсу</h3>
      <ul class="sections-list">
        <li>1. Що таке WordPress?</li>
        <li>2. CMS, домени, хостинг — базові поняття</li>
        <li>3. Установка WordPress</li>
        <li>4. Налаштування панелі керування</li>
        <li>5. Вибір та установка теми</li>
        <li>6. Робота з Gutenberg</li>
        <li>7. Плагіни — що це та як працюють</li>
        <li>8. Створення сторінок</li>
        <li>9. Створення записів</li>
        <li>10. Медійні файли</li>
        <li>11. Користувачі та ролі</li>
        <li>12. Меню та віджети</li>
        <li>13. SEO базове</li>
        <li>14. Оптимізація продуктивності</li>
        <li>15. Безпека сайту</li>
        <li>16. Резервні копії</li>
        <li>17. Перенесення сайту</li>
        <li>18. Робота з формами</li>
        <li>19. Інтернет-магазин на WooCommerce</li>
        <li>20. Деплой сайту</li>

        <li class="practice">Практичне заняття №1 — створення блогу</li>
        <li class="practice">Практичне заняття №2 — створення бізнес-сторінки</li>
        <li class="practice">Практичне заняття №3 — створення міні-магазину</li>
      </ul>
    </div>
  `,
  reviews: `
    <div class="tab-content">
      <h3>Відгуки студентів</h3>

      <div class="review">
        ⭐⭐⭐⭐⭐ <br>
        “Неймовірний курс! Почала з нуля, а вже створила свій перший сайт.”
      </div>

      <div class="review">
        ⭐⭐⭐⭐⭐ <br>
        “Чітка структура, багато корисних фішок, класна подача матеріалу.”
      </div>

      <div class="review">
        ⭐⭐⭐⭐ <br>
        “Хотілося б трохи більше про SEO, але загалом курс супер!”
      </div>

      <div class="review">
        ⭐⭐⭐⭐⭐ <br>
        “Практичні завдання — це топ! Реально навчають створювати сайти.”
      </div>

      <div class="review">
        ⭐⭐⭐⭐⭐ <br>
        “Викладач все пояснює дуже доступно. Найкращий курс з WordPress!”
      </div>
    </div>
  `,
};

// Початковий контент
document.getElementById("tabContent").innerHTML = tabsData.description;

// Перемикач вкладок
document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelector(".tab.active").classList.remove("active");
    tab.classList.add("active");

    const tabKey = tab.getAttribute("data-tab");
    document.getElementById("tabContent").innerHTML = tabsData[tabKey];
  });
});
