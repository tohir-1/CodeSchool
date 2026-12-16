// Matnlar tartibi: [uz, ru, en]
const UI={
home:['Bosh sahifa','Главная','Home'],courses:['Kurslar','Курсы','Courses'],editor:['Muharrir','Редактор','Editor'],
hero:['Dasturlashni noldan o‘rganing','Изучайте программирование с нуля','Learn programming from zero'],
sub:['Qisqa darslar, testlar va brauzerda kod yozish.','Короткие уроки, тесты и код прямо в браузере.','Short lessons, quizzes and code in your browser.'],
start:['O‘rganishni boshlash','Начать обучение','Start learning'],done:['Tugatdim','Урок пройден','Mark as completed'],
completed:['Tugatilgan','Пройдено','Completed'],try:['Muharrirda sinash','Открыть в редакторе','Try in editor'],
quiz:['Test','Тест','Quiz'],right:['To‘g‘ri!','Верно!','Correct!'],wrong:['Noto‘g‘ri, qayta urining.','Неверно, попробуйте ещё.','Wrong, try again.'],
run:['Ishga tushirish','Запустить','Run'],save:['Saqlash','Сохранить','Save'],saved:['Saqlandi','Сохранено','Saved'],
reset:['Boshlang‘ich kod','Сбросить','Reset'],clear:['Tozalash','Очистить','Clear'],download:['Yuklab olish','Скачать','Download'],
fail:['Saqlab bo‘lmadi','Не удалось сохранить','Could not save']};
const L=(title,text,code,lang)=>({title,text,code,lang});
const COURSES=[
{id:'html',name:'HTML',lessons:[
L(['HTMLga kirish','Введение в HTML','HTML introduction'],['HTML sahifa tuzilishini teglar bilan tasvirlaydi. Ko‘p teglar ochiladi va yopiladi. h1 — asosiy sarlavha, p — paragraf.','HTML описывает структуру страницы тегами. Большинство тегов открываются и закрываются. h1 — главный заголовок, p — абзац.','HTML describes page structure with tags. Most tags open and close. h1 is the main heading, p is a paragraph.'],'<h1>CodeSchool</h1>\n<p>Hello!</p>','html'),
L(['Havola va rasmlar','Ссылки и изображения','Links and images'],['a tegining href atributi manzilni belgilaydi. img tegida src — rasm manzili, alt — rasm tavsifi.','Атрибут href тега a задаёт адрес. У img атрибут src — путь к картинке, alt — её описание.','The href attribute of a sets the address. On img, src is the image path and alt describes it.'],'<a href="https://developer.mozilla.org" target="_blank">MDN</a>\n<img src="photo.jpg" alt="Photo">','html')],
q:{t:['Eng katta sarlavha tegi qaysi?','Какой тег задаёт главный заголовок?','Which tag is the top-level heading?'],o:['<h6>','<h1>','<head>'],a:1}},
{id:'css',name:'CSS',lessons:[
L(['Selektor va ranglar','Селекторы и цвета','Selectors and colors'],['CSS qoidasi selektor va xususiyatlardan iborat. color matn rangini, background fonni belgilaydi.','Правило CSS состоит из селектора и свойств. color задаёт цвет текста, background — фон.','A CSS rule has a selector and properties. color sets text color, background sets the backdrop.'],'h1 { color: #7C5CFC; }\nbody { background: #eef; }','css'),
L(['Flexbox','Flexbox','Flexbox'],['display:flex elementlarni qatorga tizadi. justify-content asosiy o‘q, align-items ko‘ndalang o‘q bo‘yicha tekislaydi.','display:flex выстраивает элементы в ряд. justify-content выравнивает по главной оси, align-items — по поперечной.','display:flex lays items in a row. justify-content aligns on the main axis, align-items on the cross axis.'],'body { display: flex; justify-content: center; align-items: center; height: 90vh; }','css')],
q:{t:['Matn rangini qaysi xususiyat o‘zgartiradi?','Какое свойство меняет цвет текста?','Which property changes text color?'],o:['color','font-color','text'],a:0}},
{id:'js',name:'JavaScript',lessons:[
L(['O‘zgaruvchilar','Переменные','Variables'],['const qayta tayinlanmaydigan, let esa qayta tayinlanadigan o‘zgaruvchi yaratadi.','const создаёт переменную без переприсваивания, let — с переприсваиванием.','const creates a binding you cannot reassign; let can be reassigned.'],'const name = "Ali";\nlet score = 5;\nscore += 10;\nconsole.log(name, score);','js'),
L(['Funksiyalar','Функции','Functions'],['Funksiya qayta ishlatiladigan kod bo‘lagi. U parametr qabul qiladi va return orqali qiymat qaytaradi.','Функция — переиспользуемый блок кода. Она принимает параметры и возвращает значение через return.','A function is a reusable block. It takes parameters and returns a value with return.'],'function add(a, b) {\n  return a + b;\n}\nconsole.log(add(2, 3));','js')],
q:{t:['typeof [] natijasi?','Что вернёт typeof []?','What does typeof [] return?'],o:['"array"','"object"','"list"'],a:1}}];
