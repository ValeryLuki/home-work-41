# React + Axios + useEffect


## Реалізація

У проєкті є три основні компоненти:

- **App.jsx**  
  Головний компонент. Керує станом `userId`, дозволяє перемикати користувачів кнопками. Рендерить:
  - `<UserData />` — дані користувача
  - `<UserPosts />` — пости цього користувача

- **UserData.jsx**  
  Виконує запит до `https://jsonplaceholder.typicode.com/users/{id}`.  
  Використовує `axios` та `useEffect` для отримання даних при зміні `userId`.  
  Має три стани:
  - `loading` — показує повідомлення «Завантаження даних користувача...»
  - `error` — показує повідомлення про помилку
  - `data` — відображає ім’я, email, телефон і компанію користувача

- **UserPosts.jsx**  
  Виконує запит до `https://jsonplaceholder.typicode.com/posts?userId={id}`.  
  Аналогічно керує станами `loading`, `error`, `posts`.  
  Виводить список постів із заголовком та текстом.

---

## Використані технології
- [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- [Axios](https://axios-http.com/)
- Хуки: `useState`, `useEffect`
- CSS-модулі для стилізації (окремі `.css` файли для кожного компонента)

---

