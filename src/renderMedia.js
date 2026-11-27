const image=name=>'/assets/render-imgImage'+name+'.webp';
export const renderScenarios=[
 {label:'Обработка',mobileLabel:['Обработка','рендера'],before:image(402),after:image(401),alt:'Фасад жилого комплекса после обработки',beforeAlt:'Исходный рендер фасада'},
 {label:'Люди в кадре',mobileLabel:['Люди','в кадре'],before:image(400),after:image(399),alt:'Девушка у окна в интерьере квартиры',beforeAlt:'Интерьер квартиры без людей'},
 {label:'Смена сезона',mobileLabel:['Смена','сезона'],before:image(398),after:image(327),alt:'Жилой комплекс осенью',beforeAlt:'Жилой комплекс летом'},
 {label:'Без рендера',mobileLabel:['Без','рендера'],before:null,after:image(403),alt:'Визуализация фитнес-студии',beforeAlt:'Задание на визуализацию фитнес-студии'}
];
