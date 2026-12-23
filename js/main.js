/* ═══════════════════════════════════════════════════════
   LA TERRAZA DE LUPITA — MAIN JS
   IIFE + window.__BRAND__ pattern
   ═══════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── Brand config ── */
  window.__BRAND__ = {
    name: 'La Terraza de Lupita by Mister Mechada',
    phone: '56990998900',
    deliveryMin: 5000,
    deliveryZones: [
      { zone: 'Villa Hermosa' },
      { zone: 'Casas Chubi' },
      { zone: 'Camino Lampa / Av. España' },
      { zone: 'Sol y Luna' },
      { zone: 'Santa Sara' },
      { zone: 'Santa Carolina' }
    ]
  };

  var CUSTOM_PROTEINS = [
    'Pollo a la plancha', 'Carne mechada', 'Vacuno salteado', 'Pollo apanado', 'Lomo de cerdo'
  ];
  var CUSTOM_INGREDIENTS = [
    'Aceitunas', 'Cebolla morada', 'Frijoles', 'Lechuga', 'Pepinillos', 'Poroto verde',
    'Arroz Lupita', 'Champiñón salteado', 'Guacamole', 'Papas fritas', 'Pico de gallo',
    'Queso', 'Cebolla caramelizada', 'Choclo', 'Jalapeño', 'Papas hilo', 'Pimentón', 'Tomate'
  ];
  var CUSTOM_SAUCES = ['Salsa verde', 'Salsa BBQ', 'Salsa de queso', 'Salsa de tocino'];
  var INCLUDED_DRINKS = [
    'Coca-Cola', 'Coca-Cola Zero', 'Fanta', 'Sprite', 'Sprite Zero',
    'Bilz', 'Kem Piña', 'Pepsi', 'Pepsi Zero', 'Limón Soda', 'Pap', 'Crush Orange'
  ];

  function customizerSteps() {
    return [
      {key:'protein',title:'Elige tu proteína',label:'Proteína',type:'single',count:1,options:CUSTOM_PROTEINS},
      {key:'ingredients',title:'Elige tres ingredientes',label:'Ingredientes',type:'multiple',count:3,options:CUSTOM_INGREDIENTS},
      {key:'sauces',title:'Elige tus salsas',label:'Salsas',type:'multiple',count:2,required:false,helperText:'Puedes elegir hasta 2 salsas (opcional)',options:CUSTOM_SAUCES}
    ];
  }

  var VEGAN_PROTEINS = ['Lentejas', 'Porotos', 'Quínoa', 'Champiñón'];

  function veganProteinStep() {
    return {key:'protein',title:'Elige tu proteína vegetal',label:'Proteína',type:'single',count:1,options:VEGAN_PROTEINS};
  }

  function veganExtrasStep(options) {
    return {
      key:'extras',
      title:'Agrega ingredientes opcionales',
      label:'Agregados',
      type:'multiple',
      count:options.length,
      required:false,
      helperText:'Opcional — no selecciones nada y tu pedido queda 100% vegano.',
      options:options
    };
  }

  /* ── Product Catalog ── */
  var PRODUCTS = [
    // ─── Para compartir (0-13 + 125-132)
    {id:0,catId:"compartir",name:"Aros de Cebolla",price:3490,desc:"12 aritos de cebolla fritas.",badges:[]},
    {id:1,catId:"compartir",name:"Papas Rústicas",price:3500,desc:"Papas fritas, acompañado de salsa de cortesía.",badges:[]},
    {id:2,catId:"compartir",name:"Empanaditas de Queso",price:4990,desc:"8 empanadas fritas",badges:[]},
    {id:3,catId:"compartir",name:"Nuggets",price:4990,desc:"10 nuggets fritos",badges:[]},
    {id:4,catId:"compartir",name:"Papas Cheddar",price:4990,desc:"Porción de papitas fritas y queso cheddar.",badges:[]},
    {id:5,catId:"compartir",name:"Salchipapas",price:5490,desc:"Papas fritas y salchichas. Acompañado de salsa kétchup.",badges:[]},
    {id:6,catId:"compartir",name:"Papas Cheddar y Tocino",price:5990,desc:"Porción de papitas fritas, tocino crujiente y queso cheddar.",badges:[]},
    {id:125,catId:"compartir",name:"Nachos con Chili de Carne",price:6490,desc:"Nachos, chili de carne, frijoles, choclo, salsa cheddar, guacamole y cebollín.",badges:[]},
    {id:126,catId:"compartir",name:"Flautitas de Pollo Fritas",price:6790,desc:"4 unidades. Pino de pollo y queso Gouda, envuelta en una tortilla de trigo frita. Acompañado de guacamole y pico de gallo.",badges:[]},
    {id:127,catId:"compartir",name:"Nachos Supremos",price:6990,desc:"Nachos, salsa cheddar, chili de carne, tomate en cubo, salsa sour cream, cebollín (opcional) y jalapeños en rodajas.",badges:[]},
    {id:128,catId:"compartir",name:"Papitas Lupita",price:8490,desc:"Papas fritas, salsa de queso cheddar, chili de carne, salsa sour cream, queso rallado, tomate en cubitos y cebollín.",badges:[]},
    {id:129,catId:"compartir",name:"Papitas Bravas",price:8490,desc:"Papas fritas, salsa de queso cheddar, chili de carne, salsa sour cream, cebollín y ají jalapeño.",badges:[]},
    {id:130,catId:"compartir",name:"Papitas Cheddar Tocino",price:8490,desc:"Papas fritas, salsa de queso cheddar, tocino en cubitos asados y queso rallado.",badges:[]},
    {id:7,catId:"compartir",name:"Boneless Lupita",price:8990,desc:"6 trozos de pollo rebozado y fritos, papas fritas, salchitacos. Acompañado de salsa de la casa.",badges:[]},
    {id:131,catId:"compartir",name:"Canastita Mexicana",price:8990,desc:"Canasta de tortilla de trigo normal, lechuga, guacamole, pollo apanado y frito y salsa de queso.",badges:[]},
    {id:132,catId:"compartir",name:"Alitas Chingonas",price:9490,desc:"6 alitas de pollo fritas, papas fritas y nachos. Acompañado de salsa BBQ, guacamole y queso rallado.",badges:[]},
    {id:8,catId:"compartir",name:"Mister Alitas",price:9990,desc:"6 alitas apanadas, 6 empanaditas de queso y papitas fritas.",badges:[]},
    {id:9,catId:"compartir",name:"Mister Nuggets",price:10990,desc:"8 nuggets de pollo, 8 empanaditas de queso y papitas fritas.",badges:[]},
    {id:10,catId:"compartir",name:"Carnita al Disco",price:14990,desc:"Lomo liso de 300 g acompañado de verduras surtidas y papas asadas. Acompañado de salsa sour cream o guacamole.",badges:["local"]},
    {id:11,catId:"compartir",name:"Fajitas al Disco",price:16990,desc:"6 tortillas, carne de vacuno, pollo, verduras surtidas, queso rallado, lechuga, pico de gallo, frijoles, guacamole, sour cream.",badges:["local"]},
    {id:12,catId:"compartir",name:"Trilogía de Taquitos",price:17990,desc:"2 taquitos de pollo, 2 taquitos de carnita, 2 taquitos de cochinito. Lechuga, choclo, guacamole, pico de gallo, salsa sour cream y limón.",badges:[]},
    {id:13,catId:"compartir",name:"Tablita Lupita Tex-Mex",price:19990,desc:"Quesadilla de carne, flautitas de pollo, Alitas Chingonas, nachos con guacamole, aritos de cebolla, papitas fritas. Acompañado de salsas pico de gallo, salsa de la casa y BBQ.",badges:[]},

    // ─── Chorrillanas (14-28)
    {id:14,catId:"chorrillanas",name:"Tradicional",price:7490,desc:"Papas fritas, carne mechada, cebolla caramelizada, chorizo y huevo frito.",badges:[],variants:{title:"Elige tamaño",required:true,options:[{label:"Individual",price:7490},{label:"2 personas",price:11990},{label:"3 personas",price:15990},{label:"4 personas",price:19990}]}},
    {id:15,catId:"chorrillanas",name:"Suprema",price:11990,desc:"Papas fritas, pollo, salsa blanca, champiñón y cebollín.",badges:[],variants:{title:"Elige tamaño",required:true,options:[{label:"2 personas",price:11990},{label:"3 personas",price:15990},{label:"4 personas",price:19990}]}},
    {id:16,catId:"chorrillanas",name:"Pollo Mongoliano",price:11990,desc:"Papas fritas, pollo, cebollín, salsa de ostras y salsa de soya.",badges:[],variants:{title:"Elige tamaño",required:true,options:[{label:"2 personas",price:11990},{label:"3 personas",price:15990},{label:"4 personas",price:19990}]}},
    {id:17,catId:"chorrillanas",name:"Papas Champi",price:11990,desc:"Papas fritas, champiñón, cebollín y salsa de ostras.",badges:["local"],variants:{title:"Elige tamaño",required:true,options:[{label:"2 personas",price:11990},{label:"3 personas",price:15990},{label:"4 personas",price:19990}]}},
    {id:18,catId:"chorrillanas",name:"La Vegetariana",price:11990,desc:"Papas fritas, cebolla, champiñón, pimentón, cebollín y salsa de queso.",badges:["vegetariano"],variants:{title:"Elige tamaño",required:true,options:[{label:"2 personas",price:11990},{label:"3 personas",price:15990},{label:"4 personas",price:19990}]}},
    {id:19,catId:"chorrillanas",name:"Chicken Teriyaki",price:11990,desc:"Papas fritas, pollo, cebollín, champiñón, sésamo y salsa teriyaki.",badges:[],variants:{title:"Elige tamaño",required:true,options:[{label:"2 personas",price:11990},{label:"3 personas",price:15990},{label:"4 personas",price:19990}]}},
    {id:20,catId:"chorrillanas",name:"Lomo Saltado",price:15990,desc:"Papas fritas, carne de vacuno, cebolla morada, tomate, salsa de soya y salsa de ostras.",badges:[],variants:{title:"Elige tamaño",required:true,options:[{label:"3 personas",price:15990},{label:"4 personas",price:19990}]}},
    {id:21,catId:"chorrillanas",name:"Carne Mongoliana",price:15990,desc:"Papas fritas, lomo liso, cebollín, queso cheddar, salsa de ostras y salsa de soya.",badges:[],variants:{title:"Elige tamaño",required:true,options:[{label:"3 personas",price:15990},{label:"4 personas",price:15990}]}},
    {id:22,catId:"chorrillanas",name:"El Fabi",price:15990,desc:"Papas fritas, chorizo, carne mechada, pollo, tocino y huevo frito.",badges:[],variants:{title:"Elige tamaño",required:true,options:[{label:"3 personas",price:15990},{label:"4 personas",price:19990}]}},
    {id:23,catId:"chorrillanas",name:"Tradicional Extra",price:18990,desc:"Papas fritas, cebolla caramelizada, extra carne de cerdo, extra carne mechada y huevo frito.",badges:[],variants:{title:"Elige tamaño",required:true,options:[{label:"3 personas",price:18990},{label:"4 personas",price:22990}]}},
    {id:24,catId:"chorrillanas",name:"Suprema Camarón",price:18990,desc:"Papas fritas, salsa blanca, cebollín, champiñón, pollo y camarón.",badges:["local"],variants:{title:"Elige tamaño",required:true,options:[{label:"3 personas",price:18990},{label:"4 personas",price:22990}]}},
    {id:25,catId:"chorrillanas",name:"La Reina de la Casa",price:18990,desc:"Papas fritas, salsa blanca, champiñón, pollo apanado, ciboulette y queso rallado.",badges:[],variants:{title:"Elige tamaño",required:true,options:[{label:"3 personas",price:18990},{label:"4 personas",price:22990}]}},
    {id:26,catId:"chorrillanas",name:"Don Simón",price:22990,desc:"Papas fritas, salsa blanca, pollo, carne mechada, cebollín y champiñón.",badges:[],variants:{title:"Elige tamaño",required:true,options:[{label:"3 personas",price:22990},{label:"4 personas",price:25990}]}},
    {id:27,catId:"chorrillanas",name:"La Carnívora",price:22990,desc:"Papas fritas, cebolla caramelizada, chorizo, pollo, carne mechada, lomo de cerdo y huevo frito.",badges:[],variants:{title:"Elige tamaño",required:true,options:[{label:"3 personas",price:22990},{label:"4 personas",price:25990}]}},
    {id:28,catId:"chorrillanas",name:"Mar y Tierra",price:22990,desc:"Papas fritas, cebolla caramelizada, chorizo, carne de vacuno, pollo, camarón, algas y huevo frito.",badges:[],variants:{title:"Elige tamaño",required:true,options:[{label:"3 personas",price:22990},{label:"4 personas",price:25990}]}},

    // ─── Chorri Plancha — solo en el local (29-33)
    {id:29,catId:"chorrillanas",name:"Chorri Plancha — Suprema",price:11990,desc:"Papas fritas, pollo, salsa blanca, champiñón y cebollín.",badges:["local"]},
    {id:30,catId:"chorrillanas",name:"Chorri Plancha — Pollo Mongoliano",price:11990,desc:"Papas fritas, pollo, cebollín, salsa de ostras y salsa de soya.",badges:["local"]},
    {id:31,catId:"chorrillanas",name:"Chorri Plancha — Carne Mongoliana",price:11990,desc:"Papas fritas, lomo liso, cebollín, queso cheddar, salsa de ostras y salsa de soya.",badges:["local"]},
    {id:32,catId:"chorrillanas",name:"Chorri Plancha — Pollo Champiñón",price:11990,desc:"Papas fritas, pollo, cebollín, salsa de la casa y champiñón.",badges:["local"]},
    {id:33,catId:"chorrillanas",name:"Chorri Plancha — Especial de la Casa",price:13990,desc:"Papas fritas, queso mozzarella, carne, salsa de la casa y camarón.",badges:["local"]},

    // ─── Cocina mexicana (34-46 + 122-124)
    {id:34,catId:"mexicana",name:"Salchitacos",price:5990,desc:"Salchichas en tortilla de maíz y papas fritas. Acompañado de salsa marinada y salsa kétchup.",badges:[]},
    {id:35,catId:"mexicana",name:"Arma tu Fajita XL",price:6490,desc:"Tortilla de trigo XL con una proteína, tres ingredientes y hasta dos salsas opcionales. Incluye papas fritas.",badges:["personalizable"],hideFromGrid:true,customizer:{steps:customizerSteps()}},
    {id:122,catId:"mexicana",name:"Taco a tu pinta",price:6490,desc:"Dos unidades en tortilla de trigo, preparadas con una proteína, tres ingredientes y hasta dos salsas opcionales. Incluye papas fritas.",badges:["personalizable"],hideFromGrid:true,customizer:{steps:customizerSteps()}},
    {id:123,catId:"mexicana",name:"Taco El Luchador",price:5990,desc:"2 unidades. Pollo o cochinito, lechuga, frijoles pre-fritos, cebolla, salsa verde.",badges:[],variants:{title:"Elige tu proteína",required:true,options:[{label:"Pollo"},{label:"Cochinito"}]}},
    {id:124,catId:"mexicana",name:"Tacos al Pastor",price:6490,desc:"2 unidades. Carne de cochinito macerada con un toque de ají. Lechuga, guacamole, cebolla morada y cilantro.",badges:[]},
    {id:36,catId:"mexicana",name:"Súper Burrito de Carne",price:6290,desc:"Tortilla de trigo normal, carne, arroz Lupita (verde y sabroso), frijoles, lechuga, salsa verde y guacamole. Acompañado de papas fritas o nachos.",badges:[],variants:{title:"Acompañamiento",required:true,options:[{label:"Papas"},{label:"Nachos"}]}},
    {id:37,catId:"mexicana",name:"Burrito Lupita",price:6690,desc:"Tortilla de trigo normal, pollo, arroz Lupita (verde y sabroso) queso, frijoles, lechuga, salsa verde y guacamole. Acompañado de papas fritas o nachos.",badges:[],variants:{title:"Acompañamiento",required:true,options:[{label:"Papas"},{label:"Nachos"}]}},
    {id:38,catId:"mexicana",name:"Burrito El Facu",price:6690,desc:"Tortilla de trigo normal, carne mechada, arroz Lupita, cebolla caramelizada, frijoles y queso cheddar. Acompañado de papas fritas o nachos.",badges:[],variants:{title:"Acompañamiento",required:true,options:[{label:"Papas"},{label:"Nachos"}]}},
    {id:39,catId:"mexicana",name:"Chilaquiles",price:6690,desc:"Tortilla de trigo, pino de carne con frijoles negros, pico de gallo, queso rallado y huevo frito, con salsa roja o verde a elección.",badges:[],variants:{title:"Elige salsa",required:true,options:[{label:"Salsa roja"},{label:"Salsa verde"}]}},
    {id:40,catId:"mexicana",name:"Enchilada de Pollo",price:7490,desc:"Pollo desmenuzado, pimientos rojos, un toque de ajo y queso, envuelto en tortilla de trigo. Acompañado de lechuga, pico de gallo, queso rallado y guacamole.",badges:[]},
    {id:41,catId:"mexicana",name:"Quesadilla de Pollo",price:6990,desc:"Tortilla de trigo normal, pollo, cebolla finamente picada y queso. Acompañado de guacamole, pico de gallo y sour cream.",badges:[]},
    {id:42,catId:"mexicana",name:"Quesadilla de Verduras",price:7490,desc:"Tortilla de trigo normal, choclo, champiñones, cebollín o cebolla finamente picada y queso. Acompañado de guacamole, pico de gallo y sour cream.",badges:["vegetariano"]},
    {id:43,catId:"mexicana",name:"Quesadilla de Carne",price:7990,desc:"Tortilla de trigo normal, carne, cebolla finamente picada y queso. Acompañado de guacamole, pico de gallo y sour cream.",badges:[]},
    {id:44,catId:"mexicana",name:"El Terrible Burrito",price:7790,desc:"Tortilla de trigo normal, carne, pollo, arroz Lupita (verde y sabroso), frijoles, papas fritas, queso, lechuga, salsa verde y salsa de tocino. Acompañado de salsas, pico de gallo y nachos.",badges:[]},
    {id:45,catId:"mexicana",name:"Quesadilla de Camarón",price:9490,desc:"Tortilla de trigo normal, camarones, cebolla finamente picada y queso. Acompañado de guacamole, pico de gallo y sour cream.",badges:[]},
    {id:46,catId:"mexicana",name:"Quesadilla Mixta",price:9990,desc:"Tortilla de trigo normal, carne, pollo, cebolla finamente picada y queso. Acompañado de guacamole, pico de gallo y sour cream.",badges:[]},

    // ─── Sándwiches (47-62)
    {id:51,catId:"sandwiches",name:"La Chilena",price:4490,desc:"Tomate, cebolla morada, cilantro, ají verde opcional y mayonesa de la casa.",badges:[],variants:{title:"Elige proteína",required:true,options:[{label:"Churrasco",price:4490},{label:"Lomito",price:4490},{label:"Pollo",price:4490},{label:"Mechada",price:5800}]}},
    {id:49,catId:"sandwiches",name:"Completa",price:4800,desc:"Tomate, americana, chucrut y mayonesa de la casa.",badges:[],variants:{title:"Elige proteína",required:true,options:[{label:"Churrasco",price:4800},{label:"Lomito",price:4800},{label:"Pollo",price:4800},{label:"Mechada",price:5800},{label:"Hamburguesa casera",price:4800}]}},
    {id:50,catId:"sandwiches",name:"Pobre",price:4800,desc:"Cebolla caramelizada y huevo frito.",badges:[],variants:{title:"Elige proteína",required:true,options:[{label:"Churrasco",price:4800},{label:"Lomito",price:4800},{label:"Pollo",price:4800},{label:"Mechada",price:5800},{label:"Hamburguesa casera",price:4800}]}},
    {id:52,catId:"sandwiches",name:"Chacarera",price:4800,desc:"Tomate, poroto verde, ají opcional y mayonesa de la casa.",badges:[],variants:{title:"Elige proteína",required:true,options:[{label:"Churrasco",price:4800},{label:"Lomito",price:4800},{label:"Pollo",price:4800},{label:"Mechada",price:5800},{label:"Hamburguesa casera",price:4800}]}},
    {id:48,catId:"sandwiches",name:"Italiana",price:4800,desc:"Tomate, palta y mayonesa de la casa.",badges:[],variants:{title:"Elige proteína",required:true,options:[{label:"Churrasco",price:4800},{label:"Lomito",price:4800},{label:"Pollo",price:4800},{label:"Mechada",price:5800},{label:"Hamburguesa casera",price:4800}]}},
    {id:47,catId:"sandwiches",name:"Luco",price:4800,desc:"Queso Gouda y queso cheddar.",badges:[],variants:{title:"Elige proteína",required:true,options:[{label:"Churrasco",price:4800},{label:"Lomito",price:4800},{label:"Pollo",price:4800},{label:"Mechada",price:5800},{label:"Hamburguesa casera",price:4800}]}},
    {id:60,catId:"sandwiches",name:"Brasileña",price:5290,desc:"Queso Gouda, queso cheddar y palta.",badges:[],variants:{title:"Elige proteína",required:true,options:[{label:"Churrasco",price:5290},{label:"Lomito",price:5290},{label:"Pollo",price:5290},{label:"Mechada",price:6290},{label:"Hamburguesa casera",price:5290}]}},
    {id:61,catId:"sandwiches",name:"Tradicional",price:5290,desc:"Lechuga, tomate, cebolla morada, pepinillo y mayonesa de la casa.",badges:[],variants:{title:"Elige proteína",required:true,options:[{label:"Churrasco",price:5290},{label:"Lomito",price:5290},{label:"Pollo",price:5290},{label:"Mechada",price:5990},{label:"Hamburguesa casera",price:5290}]}},
    {id:58,catId:"sandwiches",name:"La Napolitana",price:5290,desc:"Queso Gouda, tomate asado, aceitunas, orégano y salsa atomatada.",badges:[],variants:{title:"Elige proteína",required:true,options:[{label:"Churrasco",price:5290},{label:"Lomito",price:5290},{label:"Pollo",price:5290},{label:"Mechada",price:6290}]}},
    {id:59,catId:"sandwiches",name:"La Mexicana",price:5290,desc:"Queso cheddar, cebolla caramelizada, papas hilo, guacamole y mayonesa de la casa.",badges:[],variants:{title:"Elige proteína",required:true,options:[{label:"Churrasco",price:5290},{label:"Lomito",price:5290},{label:"Pollo",price:5290},{label:"Mechada",price:6290}]}},
    {id:54,catId:"sandwiches",name:"Queso Champi",price:5290,desc:"Queso Gouda, queso cheddar, champiñón y mayonesa de la casa.",badges:[],variants:{title:"Elige proteína",required:true,options:[{label:"Churrasco",price:5290},{label:"Lomito",price:5290},{label:"Pollo",price:5290},{label:"Mechada",price:6290},{label:"Hamburguesa casera",price:5490}]}},
    {id:57,catId:"sandwiches",name:"La Mozza",price:5290,desc:"Queso mozzarella, aceitunas y mayonesa de la casa.",badges:[],variants:{title:"Elige proteína",required:true,options:[{label:"Churrasco",price:5290},{label:"Lomito",price:5290},{label:"Pollo",price:5290},{label:"Mechada",price:6290},{label:"Hamburguesa casera",price:5490}]}},
    {id:55,catId:"sandwiches",name:"De Luxe",price:5290,desc:"Queso Gouda, queso cheddar, champiñón, cebolla caramelizada y mayonesa de la casa.",badges:[],variants:{title:"Elige proteína",required:true,options:[{label:"Churrasco",price:5290},{label:"Lomito",price:5290},{label:"Pollo",price:5290},{label:"Mechada",price:6290},{label:"Hamburguesa casera",price:5290}]}},
    {id:56,catId:"sandwiches",name:"Gringa",price:5290,desc:"Queso Gouda, queso cheddar, cebolla morada, tocino y mayonesa de la casa.",badges:[],variants:{title:"Elige proteína",required:true,options:[{label:"Churrasco",price:5290},{label:"Lomito",price:5290},{label:"Pollo",price:5290},{label:"Mechada",price:6290},{label:"Hamburguesa casera",price:5290}]}},
    {id:53,catId:"sandwiches",name:"Doble Queso",price:5290,desc:"Doble queso Gouda y doble queso cheddar.",badges:[],variants:{title:"Elige proteína",required:true,options:[{label:"Churrasco",price:5290},{label:"Lomito",price:5290},{label:"Pollo",price:5290},{label:"Mechada",price:6290},{label:"Hamburguesa casera",price:5290}]}},
    {id:62,catId:"sandwiches",name:"La de la Casa",price:5490,desc:"Lechuga, tomate, cebolla morada, pepinillo, huevo y mayonesa de la casa.",badges:[],variants:{title:"Elige proteína",required:true,options:[{label:"Churrasco",price:5490},{label:"Lomito",price:5490},{label:"Pollo",price:5490},{label:"Mechada",price:6490}]}},

    // ─── Hamburguesas (63-70)
    {id:63,catId:"hamburguesas",name:"Clásica Burger",price:5490,desc:"Hamburguesa casera, lechuga, tomate, queso mozzarella, cebolla y kétchup.",badges:[]},
    {id:64,catId:"hamburguesas",name:"La Texana",price:5990,desc:"Hamburguesa casera, lechuga, tomate, queso cheddar, aros de cebolla y salsa BBQ.",badges:[]},
    {id:65,catId:"hamburguesas",name:"Tex-Mex Burger",price:5990,desc:"Hamburguesa casera, queso cheddar, guacamole, tomate, jalapeño en rodajas, salsa chipotle y papitas fritas.",badges:[]},
    {id:66,catId:"hamburguesas",name:"La Doble Barbacoa",price:5990,desc:"Doble hamburguesa casera, queso cheddar, cebolla morada, pepinillo, lechuga, salsa BBQ y cebolla crispy.",badges:[]},
    {id:67,catId:"hamburguesas",name:"Doble Cheeseburger",price:6490,desc:"Doble hamburguesa casera, queso cheddar, cebolla morada, pepinillo, lechuga y mayonesa de casa.",badges:[]},
    {id:68,catId:"hamburguesas",name:"La Pizza Burger",price:6490,desc:"Hamburguesa casera, tomate, cebolla caramelizada, queso mantecoso, aceite de oliva y pepperoni.",badges:[]},
    {id:69,catId:"hamburguesas",name:"La Poderosa",price:7990,desc:"Doble hamburguesa casera, tomate, lechuga, cebolla morada, pepinillo, huevo frito, tocino y mayonesa de la casa.",badges:[]},
    {id:70,catId:"hamburguesas",name:"La Terrible",price:8490,desc:"Doble hamburguesa casera, queso Gouda, queso cheddar, lechuga, tomate, cebolla morada, pepinillo, huevo frito, tocino, chorizo y mayonesa de la casa.",badges:[]},

    // ─── Especiales (71-76)
    {id:71,catId:"especiales",name:"Milanesa de Pollo",price:6990,desc:"Receta argentina, milanesa, tomate, lechuga, huevo frito y mayonesa de la casa.",badges:[]},
    {id:72,catId:"especiales",name:"Milanesa Kaiser",price:6990,desc:"Receta argentina, milanesa de pollo, jamón planchado, queso Gouda, lechuga, tomate, huevo frito y mayonesa de la casa o tocino ahumado.",badges:[]},
    {id:73,catId:"especiales",name:"Lomo Saltado",price:6990,desc:"Lomo liso, cebolla morada, tomate, salsa de soya y salsa de ostras.",badges:[]},
    {id:74,catId:"especiales",name:"Lomo a la Napolitana",price:6990,desc:"Lomo liso, queso, tomate, orégano, aceite de oliva y aceitunas.",badges:[]},
    {id:75,catId:"especiales",name:"Crispy Sandwich",price:6990,desc:"Pollo crispy, lechuga, tomate, queso Gouda, tocino, mayonesa de tocino ahumado y salsa BBQ.",badges:[]},
    {id:76,catId:"especiales",name:"Milanesa de Vacuno",price:7490,desc:"Receta argentina, milanesa, tomate, lechuga, huevo frito y mayonesa de la casa.",badges:[]},

    // ─── Veganos y Vegetarianos (200-208)
    // Se sirven 100% veganos por defecto (proteína vegetal + vegetales). El queso, la mayonesa
    // casera y el huevo frito son opcionales incluidos en el selector de cada producto (sin costo
    // adicional) — nunca vienen incluidos automáticamente.
    {id:200,catId:"veganos",name:"Completa",price:4990,desc:"Tomate, salsa americana y chucrut. 100% vegana; suma mayonesa casera de forma opcional.",badges:["vegano","personalizable"],customizer:{steps:[veganProteinStep(), veganExtrasStep(["Mayonesa casera"])]}},
    {id:201,catId:"veganos",name:"Chacarera",price:4990,desc:"Tomate, poroto verde crujiente y ají a pedido. 100% vegana; suma mayonesa casera de forma opcional.",badges:["vegano","personalizable"],customizer:{steps:[veganProteinStep(), veganExtrasStep(["Mayonesa casera"])]}},
    {id:202,catId:"veganos",name:"Luco",price:4990,desc:"Tu proteína vegetal a la plancha, sola y sabrosa. 100% vegano; suma queso Gouda o cheddar de forma opcional.",badges:["vegano","personalizable"],customizer:{steps:[veganProteinStep(), veganExtrasStep(["Queso Gouda", "Queso Cheddar"])]}},
    {id:203,catId:"veganos",name:"Pobre",price:4990,desc:"Cebolla caramelizada. 100% vegana; suma huevo frito de forma opcional.",badges:["vegano","personalizable"],customizer:{steps:[veganProteinStep(), veganExtrasStep(["Huevo frito"])]}},
    {id:204,catId:"veganos",name:"Italiana",price:4990,desc:"Tomate y palta. 100% vegana; suma mayonesa casera de forma opcional.",badges:["vegano","personalizable"],customizer:{steps:[veganProteinStep(), veganExtrasStep(["Mayonesa casera"])]}},
    {id:205,catId:"veganos",name:"Doble Queso",price:5490,desc:"Tu proteína vegetal a la plancha, sola y sabrosa. 100% vegano; suma doble queso Gouda y doble cheddar de forma opcional.",badges:["vegano","personalizable"],customizer:{steps:[veganProteinStep(), veganExtrasStep(["Doble Queso Gouda", "Doble Queso Cheddar"])]}},
    {id:206,catId:"veganos",name:"Brasileña",price:5490,desc:"Palta cremosa. 100% vegana; suma queso Gouda o cheddar de forma opcional.",badges:["vegano","personalizable"],customizer:{steps:[veganProteinStep(), veganExtrasStep(["Queso Gouda", "Queso Cheddar"])]}},
    {id:207,catId:"veganos",name:"Vegetariana Tradicional",price:5490,desc:"Lechuga, tomate, cebolla morada y pepinillo. 100% vegana; suma mayonesa casera de forma opcional.",badges:["vegano","personalizable"],customizer:{steps:[veganProteinStep(), veganExtrasStep(["Mayonesa casera"])]}},
    {id:208,catId:"veganos",name:"De Luxe",price:5490,desc:"Champiñón salteado y cebolla caramelizada. 100% vegana; suma queso Gouda, cheddar o mayonesa casera de forma opcional.",badges:["vegano","personalizable"],customizer:{steps:[veganProteinStep(), veganExtrasStep(["Queso Gouda", "Queso Cheddar", "Mayonesa casera"])]}},

    // ─── Bebidas (91-97)
    {id:91,catId:"bebidas",name:"Bebida Express",price:1200,desc:"Vaso de bebida.",badges:[],variants:{title:"Elige tu bebida",required:true,options:[{label:"Coca-Cola"},{label:"Coca-Cola Zero"},{label:"Fanta"},{label:"Sprite"}]}},
    {id:92,catId:"bebidas",name:"Agua",price:1500,desc:"Botella individual.",badges:[],variants:{title:"Elige tipo",required:true,options:[{label:"Sin gas"},{label:"Con gas"}]}},
    {id:93,catId:"bebidas",name:"Té",price:1500,desc:"Infusión caliente.",badges:[]},
    {id:94,catId:"bebidas",name:"Bebida en lata 350 cc",price:1700,desc:"Lata individual bien fría.",badges:[],variants:{title:"Elige tu bebida",required:true,options:INCLUDED_DRINKS.map(function (label) { return {label:label}; })}},
    {id:96,catId:"bebidas",name:"Café",price:2000,desc:"Preparado al momento.",badges:[]},
    {id:97,catId:"bebidas",name:"Bebida en botella 1,25 L",price:3000,desc:"Para toda la mesa.",badges:[],variants:{title:"Elige tu bebida",required:true,options:[{label:"Coca-Cola"},{label:"Coca-Cola Zero"},{label:"Sprite"},{label:"Fanta"}]}},
    {id:95,catId:"bebidas",name:"Jugos",price:3000,desc:"Variedades. Consultar por stock.",badges:[],variants:{title:"Elige tu sabor",required:true,options:[{label:"Jumex Durazno"},{label:"Jumex Guayaba"},{label:"Jumex Manzana"},{label:"Jumex Piña"},{label:"Jumex Mango"},{label:"Jumex Piña-Coco"}]}},

    // ─── Salsas (102-105 + 137-139)
    {id:102,catId:"salsas",name:"Salsa verde",price:800,desc:"Salsa verde.",badges:[]},
    {id:137,catId:"salsas",name:"Salsa de queso cheddar",price:800,desc:"Salsa de queso cheddar.",badges:[]},
    {id:138,catId:"salsas",name:"Salsa barbacoa",price:800,desc:"Salsa barbacoa.",badges:[]},
    {id:103,catId:"salsas",name:"Pico de gallo",price:1200,desc:"Pico de gallo.",badges:[]},
    {id:104,catId:"salsas",name:"Sour cream",price:1200,desc:"Sour cream.",badges:[]},
    {id:105,catId:"salsas",name:"Guacamole",price:1200,desc:"Guacamole.",badges:[]},
    {id:139,catId:"salsas",name:"Salsa de tocino",price:1200,desc:"Salsa de tocino ahumado.",badges:[]},

    // ─── Agregados (106-121 + 133-135)
    {id:106,catId:"agregados",name:"Cebolla caramelizada",price:800,desc:"",badges:[]},
    {id:133,catId:"agregados",name:"Cebolla morada",price:800,desc:"",badges:[]},
    {id:107,catId:"agregados",name:"Choclo",price:800,desc:"",badges:[]},
    {id:108,catId:"agregados",name:"Huevo",price:800,desc:"",badges:[]},
    {id:109,catId:"agregados",name:"Jalapeño",price:800,desc:"",badges:[]},
    {id:112,catId:"agregados",name:"Lechuga",price:800,desc:"",badges:[]},
    {id:134,catId:"agregados",name:"Pepinillo",price:800,desc:"",badges:[]},
    {id:135,catId:"agregados",name:"Poroto verde",price:800,desc:"",badges:[]},
    {id:110,catId:"agregados",name:"Queso",price:800,desc:"",badges:[]},
    {id:111,catId:"agregados",name:"Tomate",price:800,desc:"",badges:[]},
    {id:136,catId:"agregados",name:"Mayonesa casera",price:800,desc:"",badges:[]},
    {id:113,catId:"agregados",name:"Arroz",price:1000,desc:"",badges:[]},
    {id:116,catId:"agregados",name:"Champiñón",price:1200,desc:"",badges:[]},
    {id:117,catId:"agregados",name:"Frijoles negros",price:1200,desc:"",badges:[]},
    {id:114,catId:"agregados",name:"Palta",price:1200,desc:"",badges:[]},
    {id:115,catId:"agregados",name:"Tocino",price:1200,desc:"",badges:[]},
    {id:118,catId:"agregados",name:"Pollo",price:2000,desc:"",badges:[]},
    {id:119,catId:"agregados",name:"Carne",price:2500,desc:"",badges:[]},
    {id:120,catId:"agregados",name:"Camarones — 6 unidades",price:3500,desc:"",badges:[]},
    {id:121,catId:"agregados",name:"Tortillas — 6 unidades",price:3500,desc:"",badges:[]}
  ];

  /* ── Category definitions ── */
  var CATEGORIES = [
    {id:"mexicana",name:"Cocina mexicana",eyebrow:"Cocina chilena · mexicana",desc:"Tortillas, frijoles y preparaciones de inspiración mexicana."},
    {id:"hamburguesas",name:"Hamburguesas",eyebrow:"A la parrilla",desc:"Todas incluyen papas rústicas."},
    {id:"chorrillanas",name:"Chorrillanas",eyebrow:"Tu antojo, en el tamaño que prefieres",desc:"Elige el tamaño antes de agregar."},
    {id:"sandwiches",name:"Sándwiches",eyebrow:"Recetas para descubrir",desc:"Elige primero la receta y luego la proteína. Incluyen papas rústicas."},
    {id:"especiales",name:"Especiales de la casa",eyebrow:"Del chef",desc:"Preparaciones propias que solo encuentras aquí."},
    {id:"compartir",name:"Para compartir",eyebrow:"Al centro de la mesa",desc:"Platos abundantes para comenzar al centro de la mesa."},
    {id:"veganos",name:"Veganos y Vegetarianos",eyebrow:"100% base vegetal",desc:"Sándwiches con proteína vegetal a elección: lentejas, porotos, quínoa o champiñón."},
    {id:"bebidas",name:"Bebidas",eyebrow:"Refresca tu antojo",desc:"Frescas y listas para tu mesa."},
    {id:"salsas",name:"Salsas",eyebrow:"El toque final",desc:"Salsas propias y clásicas para acompañar tu plato."},
    {id:"agregados",name:"Agregados",eyebrow:"Hazlo más tuyo",desc:"Complementos adicionales para personalizar el pedido."}
  ];

  /* Foto panorámica del encabezado de cada sección (de la carta en PDF): id → [archivo, posición vertical, zoom, origen del zoom]. */
  var SECTION_PHOTOS = {
    mexicana: ['mexicana', '58%'], hamburguesas: ['hamburguesas', '56%'], chorrillanas: ['chorrillanas', '55%'],
    sandwiches: ['sandwiches', '55%'], especiales: ['especiales', '58%'], compartir: ['compartir-c', '92%'],
    veganos: ['veganos', '58%'], bebidas: ['bebidas', '18%'], agregados: ['agregados-b', '65%'],
    salsas: ['salsas-c', '65%']
  };

  /* ── State ── */
  var cart = [];
  var currentProduct = null;
  var fulfillment = 'retiro';
  var deliveryPrice = 0;
  var selectedDeliveryZone = '';
  var deliveryAddress = '';
  var selectedTable = '';
  var cartNotes = '';
  var customState = null;
  var orderId = '';
  var lastFocusedElement = null;
  var PICKUP = { address: 'Chile 1040, Batuco, Lampa', maps: 'https://maps.app.goo.gl/sPjfUB7scwAEMmuQ7' };

  /* Ficha de producto: id → [foto en assets/img/, posición vertical del encuadre (%)].
     La foto lleva el título impreso abajo; el encuadre 3:2 deja el plato y corta el título.
     Los productos que no están aquí abren la ficha sin foto. */
  var PRODUCT_PHOTOS = {
    13:['tablita-lupita',59], 17:['chorrillana-papas-champi',46], 24:['suprema-camaron',51], 31:['chorriplancha',42],
    37:['burrito-lupita',57], 40:['enchiladas-de-pollo',59], 44:['terrible-burrito',59], 46:['quesadilla-mixta',58],
    51:['la-chilena-plato',57], 52:['la-chacarera',52], 56:['gringa',51], 58:['la-napolitana',55], 60:['brasilena',51],
    64:['la-texana',55], 67:['doble-carne',55], 68:['la-pizza-burguer',60], 69:['la-poderosa',79], 75:['crispy-sandwich',55],
    0:['aros-de-cebolla',57], 2:['empanaditas-de-queso',60], 41:['quesadilla-de-pollo',60], 54:['queso-champi',60], 55:['de-luxe',60], 91:['bebida-express',52],
    123:['taco-luchador',55], 125:['nachos-chili-carne',42], 127:['nachos-supremos',55],
    42:['quesadilla-de-verduras',42], 70:['la-terrible',54], 207:['vegetariana-tradicional',41],
    102:['salsa-verde',40], 103:['salsa-pico-de-gallo',54], 105:['salsa-guacamole',55],
    137:['salsa-queso-cheddar',40], 138:['salsa-barbacoa',51], 139:['salsa-tocino',55]
  };

  /* Productos con varias fotos (una por opción o sabor): id → [[etiqueta, foto, posición], ...].
     Se muestran como miniaturas bajo la foto principal (encuadre 4:3). */
  var PRODUCT_GALLERY = {
    94:[['Bilz','bilz',44], ['Pepsi','pepsi',40], ['Pepsi Zero','pepsi-zero',52], ['Coca-Cola Zero','coca-zero-350',52], ['Coca-Cola','coca-original-350',52], ['Kem Piña','kem',37], ['Limón Soda','limon-soda',40], ['Pap','pap',41], ['Crush Orange','crush-orange',46]],
    95:[['Jumex Durazno','jumex-durazno',47], ['Jumex Guayaba','jumex-guayaba',42], ['Jumex Manzana','jumex-manzana',32], ['Jumex Piña','jumex-pina',52], ['Jumex Mango','jumex-mango',52], ['Jumex Piña-Coco','jumex-pina-coco',52]],
    97:[['Sprite','sprite-125',52], ['Fanta','fanta-125',52], ['Coca-Cola Zero','coca-zero-125',52]]
  };

  /* ── Galería: para sumar una foto basta con agregar una línea [archivo, nombre, id del producto, ancho]. Las más nuevas, primero. ── */
  var GALLERY = [
    ['queso-champi', 'Queso Champi', 54, 900],
    ['de-luxe', 'De Luxe', 55, 900],
    ['quesadilla-de-pollo', 'Quesadilla de Pollo', 41, 900],
    ['aros-de-cebolla', 'Aros de Cebolla', 0, 900],
    ['empanaditas-de-queso', 'Empanaditas de Queso', 2, 900],
    ['burrito-lupita', 'Burrito Lupita', 37, 800],
    ['la-poderosa', 'La Poderosa', 69, 1122],
    ['la-chacarera', 'La Chacarera', 52, 800],
    ['taco-luchador', 'Taco El Luchador', 123, 800],
    ['la-napolitana', 'La Napolitana', 58, 800],
    ['doble-carne', 'Doble Cheeseburger', 67, 800],
    ['la-chilena', 'La Chilena', 51, 800],
    ['chorriplancha', 'Chorri Plancha', 31, 800],
    ['la-texana', 'La Texana', 64, 800],
    ['crispy-sandwich', 'Crispy Sandwich', 75, 800],
    ['brasilena-mechada', 'Brasileña Mechada', 60, 800],
    ['nachos-supremos', 'Nachos Supremos', 127, 800],
    ['nachos-chili-carne', 'Nachos con Chili de Carne', 125, 800],
    ['terrible-burrito', 'El Terrible Burrito', 44, 800],
    ['tablita-lupita', 'Tablita Lupita Tex-Mex', 13, 800],
    ['jumex-pina', 'Jumex Piña', 95, 900],
    ['jumex-mango', 'Jumex Mango', 95, 900],
    ['jumex-pina-coco', 'Jumex Piña-Coco', 95, 900],
    ['pepsi-zero', 'Pepsi Zero Azúcar', 94, 900],
    ['coca-zero-350', 'Coca-Cola Zero Azúcar', 94, 900],
    ['coca-original-350', 'Coca-Cola Original', 94, 900],
    ['sprite-125', 'Sprite 1,25 L', 97, 900],
    ['fanta-125', 'Fanta 1,25 L', 97, 900],
    ['coca-zero-125', 'Coca-Cola Zero Azúcar 1,25 L', 97, 900],
    ['bebida-express', 'Bebida Express', 91, 900]
  ];

  /* ── DOM Helpers ── */
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return document.querySelectorAll(s); };

  function safe(fn) {
    try { fn(); } catch (e) { console.warn('[LTL]', e); }
  }

  function fmtPrice(p) {
    var s = String(p);
    return '$' + s.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function escHtml(s) {
    return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  function cleanText(value, maxLength) {
    return String(value || '')
      .replace(/[\x00-\x1f\x7f]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, maxLength || 500);
  }

  function chileParts(date) {
    var parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Santiago',
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hour12: false
    }).formatToParts(date || new Date());
    var result = {};
    parts.forEach(function (part) { result[part.type] = part.value; });
    if (result.hour === '24') result.hour = '00';
    return result;
  }

  function formatChileDateTime(date) {
    var p = chileParts(date);
    return p.day + '/' + p.month + '/' + p.year + ' ' + p.hour + ':' + p.minute;
  }

  function chileDateISO() {
    var p = chileParts(new Date());
    return p.year + '-' + p.month + '-' + p.day;
  }

  function formatDateForMessage(value) {
    var parts = String(value || '').split('-');
    return parts.length === 3 ? parts[2] + '/' + parts[1] + '/' + parts[0] : cleanText(value, 20);
  }

  function createOrderId() {
    var p = chileParts(new Date());
    return 'WEB-' + p.year + p.month + p.day + '-' + p.hour + p.minute + '-' + String(Math.floor(Math.random() * 900) + 100);
  }

  function createReservationId() {
    var p = chileParts(new Date());
    return 'RES-' + p.year + p.month + p.day + '-' + p.hour + p.minute + '-' + String(Math.floor(Math.random() * 900) + 100);
  }

  /* Guía de la sección Veganos y Vegetarianos: explica cómo se adapta cada sándwich. */
  function dietGuideHtml() {
    return '<aside class="diet-guide" aria-label="Cómo funcionan los sándwiches veganos y vegetarianos">' +
      '<p class="diet-guide__kicker">Tú decides cómo lo quieres</p>' +
      '<div class="diet-guide__tiles">' +
        '<div class="diet-guide__tile diet-guide__tile--vegan"><span class="diet-guide__icon" aria-hidden="true">🌱</span>' +
          '<div><p class="diet-guide__name">Vegano</p><p class="diet-guide__text">Tal como se sirve: proteína vegetal y ningún producto de origen animal.</p></div></div>' +
        '<div class="diet-guide__tile diet-guide__tile--veggie"><span class="diet-guide__icon" aria-hidden="true">🧀</span>' +
          '<div><p class="diet-guide__name">Vegetariano</p><p class="diet-guide__text">¿Comes productos de origen animal? Suma queso, huevo frito o mayonesa casera al armarlo y pasa a ser vegetariano.</p></div></div>' +
      '</div>' +
      '<p class="diet-guide__foot">Todos los sándwiches se pueden modificar y los extras opcionales no tienen costo adicional. ¿Alergias o restricciones? Consúltanos antes de pedir.</p>' +
    '</aside>';
  }

  /* ═══ RENDER MENU SECTIONS ═══ */
  function renderMenu() {
    var container = $('#menu-sections');
    if (!container) return;
    var html = '';

    CATEGORIES.forEach(function (cat, catIndex) {
      var prods = PRODUCTS.filter(function (p) { return p.catId === cat.id && !p.hideFromGrid; });
      html += '<section class="menu-section menu-section--decor-' + (catIndex % 2 === 0 ? 'a' : 'b') + '" id="' + cat.id + '" aria-labelledby="heading-' + cat.id + '">';
      html += '<div class="section-head">';
      var sp = SECTION_PHOTOS[cat.id];
      if (sp) {
        html += '<div class="section-head__photo"><img src="assets/img/sec-' + sp[0] + '.webp" srcset="assets/img/sec-' + sp[0] + '-800.webp 800w, assets/img/sec-' + sp[0] + '.webp 1600w" sizes="(max-width: 900px) 100vw, 1100px" alt="" width="1600" height="711" loading="lazy" decoding="async" style="--py:' + sp[1] + (sp[2] ? ';--zoom:' + sp[2] + ';--zo:' + sp[3] : '') + '"></div>';
      }
      html += '<div class="section-head__plate">';
      html += '<span class="eyebrow">' + cat.eyebrow + '</span>';
      html += '<h3 id="heading-' + cat.id + '">' + cat.name + '</h3>';
      html += '<p>' + cat.desc + '</p>';
      html += '</div></div>';
      if (cat.id === 'veganos') html += dietGuideHtml();
      html += '<div class="product-grid">';

      prods.forEach(function (p, productIndex) {
        var hasVariants = !!p.variants;
        var hasChooser = hasVariants || !!p.customizer;
        html += '<article class="product-card product-card--tone-' + (productIndex % 4) + '" data-pid="' + p.id + '">';

        html += '<div class="product-card__body">';
        html += '<div class="product-card__top">';
        html += '<h4><button type="button" class="product-card__open" data-detail="' + p.id + '" aria-haspopup="dialog">' + escHtml(p.name) + '</button></h4>';

        if (hasVariants && p.variants.options && p.variants.options.some(function (o) { return o.price; })) {
          var minP = Math.min.apply(null, p.variants.options.map(function (o) { return o.price || p.price; }));
          html += '<span class="product-card__price product-card__price--from">' + fmtPrice(minP) + '</span>';
        } else {
          html += '<span class="product-card__price">' + fmtPrice(p.price) + '</span>';
        }

        html += '</div>';
        if (p.desc) html += '<p class="product-card__desc">' + escHtml(p.desc) + '</p>';
        html += '<div class="product-card__foot"><div>';

        var badgeMap = {vegano:'Vegano',vegetariano:'Vegetariano',personalizable:'Personalizable',local:'Solo en el local'};
        (p.badges || []).forEach(function (b) {
          html += '<span class="badge badge--' + b + '">' + (badgeMap[b] || b) + '</span> ';
        });

        html += '</div>';
        var btnText = hasChooser ? 'Elegir' : 'Agregar';
        var btnClass = hasChooser ? 'add-btn choose' : 'add-btn';
        html += '<button class="' + btnClass + '" type="button" data-add="' + p.id + '" aria-label="' + btnText + ' ' + escHtml(p.name) + '">' + btnText + '</button>';
        html += '</div></div></article>';
      });

      html += '</div></section>';
    });

    container.innerHTML = html;

    // Conteo de las tarjetas "Explora por antojo": siempre coincide con lo que muestra la carta
    $$('.antojo-card').forEach(function (card) {
      var sec = document.getElementById((card.getAttribute('href') || '').replace('#', ''));
      var n = sec ? sec.querySelectorAll('.product-card').length : 0;
      var out = card.querySelector('.antojo-card__count');
      if (out && n) out.textContent = n + (n === 1 ? ' opción' : ' opciones');
    });

    // Wire add buttons
    $$('[data-add]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        handleAdd(parseInt(btn.dataset.add));
      });
    });
  }

  /* ═══ CART LOGIC ═══ */
  function cartTotal() { return cart.reduce(function (s, i) { return s + i.price * i.qty; }, 0); }
  function cartCount() { return cart.reduce(function (s, i) { return s + i.qty; }, 0); }

  function addToCart(product, variantLabel, variantPrice) {
    var price = variantPrice || product.price;
    var key = String(product.id) + '|' + (variantLabel || '');
    if (!orderId) orderId = createOrderId();
    var existing = cart.find(function (c) { return c.key === key; });
    if (existing) {
      existing.qty++;
    } else {
      cart.push({ key: key, id: product.id, name: product.name, price: price, qty: 1, variant: variantLabel || null });
    }
    updateCartUI();
    showToast(product.name + ' agregado');
  }

  function removeFromCart(key) {
    cart = cart.filter(function (c) { return c.key !== key; });
    updateCartUI();
    renderCart();
  }

  function updateQty(key, delta) {
    var item = cart.find(function (c) { return c.key === key; });
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) { removeFromCart(key); return; }
    updateCartUI();
    renderCart();
  }

  /* ── Persistencia: el pedido sobrevive a recargar la página (se guarda solo en este navegador, 12 h) ── */
  var CART_STORAGE_KEY = 'lupita_cart_v1';
  var CART_TTL_MS = 12 * 60 * 60 * 1000;

  function saveCart() {
    try {
      if (!cart.length) { localStorage.removeItem(CART_STORAGE_KEY); return; }
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify({
        t: Date.now(),
        items: cart.map(function (i) { return { id: i.id, price: i.price, qty: i.qty, variant: i.variant }; })
      }));
    } catch (e) { /* almacenamiento bloqueado: el pedido sigue funcionando sin guardarse */ }
  }

  function loadCart() {
    try {
      var raw = localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return;
      var data = JSON.parse(raw);
      if (!data || !Array.isArray(data.items) || Date.now() - data.t > CART_TTL_MS) { localStorage.removeItem(CART_STORAGE_KEY); return; }
      data.items.forEach(function (s) {
        var product = PRODUCTS.find(function (p) { return p.id === s.id; });
        var qty = parseInt(s.qty, 10);
        if (!product || !(qty >= 1 && qty <= 99)) return;
        // Solo se recupera si el precio guardado sigue siendo uno vigente del producto (si cambió la carta, se descarta).
        var prices = [product.price];
        if (product.variants && product.variants.options) {
          product.variants.options.forEach(function (o) { if (o.price) prices.push(o.price); });
        }
        if (prices.indexOf(s.price) < 0) return;
        var variant = typeof s.variant === 'string' ? cleanText(s.variant, 200) : null;
        var key = String(product.id) + '|' + (variant || '');
        if (cart.some(function (c) { return c.key === key; })) return;
        cart.push({ key: key, id: product.id, name: product.name, price: s.price, qty: qty, variant: variant });
      });
    } catch (e) { cart = []; }
  }

  /* Categoría del producto, para distinguir platos con el mismo nombre (p. ej. "Tradicional" en sándwiches y chorrillanas). */
  function categoryNameOf(item) {
    var product = PRODUCTS.find(function (p) { return p.id === item.id; });
    var cat = product && CATEGORIES.find(function (c) { return c.id === product.catId; });
    return cat ? cat.name : (product && product.catId === 'salsas' ? 'Salsas' : '');
  }

  function hasHomonym(item) {
    var product = PRODUCTS.find(function (p) { return p.id === item.id; });
    return !!product && PRODUCTS.some(function (p) { return p.id !== product.id && p.name === product.name && p.catId !== product.catId; });
  }

  function updateCartUI() {
    saveCart();
    var count = cartCount();
    var total = cartTotal();
    var fabCount = $('#fab-count');
    var fabTotal = $('#fab-total');
    var fabCart = $('#fab-cart');
    if (fabCount) fabCount.textContent = count;
    if (fabTotal) fabTotal.textContent = fmtPrice(total);
    if (fabCart) fabCart.classList.toggle('visible', count > 0);
  }

  /* ═══ RENDER CART ═══ */
  function renderCart() {
    var cartBody = $('#cart-body');
    var cartFooter = $('#cart-footer');
    if (!cartBody) return;

    if (cart.length === 0) {
      orderId = '';
      cartBody.innerHTML = '<div class="cart-empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="48" height="48"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg><p>Tu pedido está vacío</p></div>';
      if (cartFooter) cartFooter.classList.add('is-hidden');
      return;
    }

    var html = '<ul class="cart-list">';
    cart.forEach(function (item) {
      html += '<li class="cart-item">';
      html += '<div class="cart-item__main"><div>';
      html += '<div class="cart-item__name">' + escHtml(item.name) + (hasHomonym(item) ? ' <span class="cart-item__cat">· ' + escHtml(categoryNameOf(item)) + '</span>' : '') + '</div>';
      if (item.variant) html += '<div class="cart-item__variant">' + escHtml(item.variant) + '</div>';
      html += '</div><div class="cart-item__price">' + fmtPrice(item.price * item.qty) + '</div></div>';
      html += '<div class="cart-item__controls">';
      html += '<div class="qty-control">';
      html += '<button type="button" class="qty-btn" data-qty-key="' + escHtml(item.key) + '" data-qty-delta="-1" aria-label="Restar una unidad de ' + escHtml(item.name) + '">−</button>';
      html += '<span class="qty-val">' + item.qty + '</span>';
      html += '<button type="button" class="qty-btn" data-qty-key="' + escHtml(item.key) + '" data-qty-delta="1" aria-label="Sumar una unidad de ' + escHtml(item.name) + '">+</button>';
      html += '</div>';
      html += '<button type="button" class="cart-remove" data-remove-key="' + escHtml(item.key) + '" aria-label="Eliminar ' + escHtml(item.name) + '">Eliminar</button>';
      html += '</div></li>';
    });
    html += '</ul>';

    // Fulfillment
    var ZONES = window.__BRAND__.deliveryZones;
    html += '<div class="fulfillment"><h3>¿Cómo quieres recibirlo?</h3>';
    html += '<div class="segmented">';
    html += '<button type="button" class="seg-btn' + (fulfillment === 'retiro' ? ' active' : '') + '" data-fulfill="retiro" aria-pressed="' + (fulfillment === 'retiro' ? 'true' : 'false') + '">Retiro en el local</button>';
    html += '<button type="button" class="seg-btn' + (fulfillment === 'delivery' ? ' active' : '') + '" data-fulfill="delivery" aria-pressed="' + (fulfillment === 'delivery' ? 'true' : 'false') + '">Delivery</button>';
    html += '<button type="button" class="seg-btn' + (fulfillment === 'mesa' ? ' active' : '') + '" data-fulfill="mesa" aria-pressed="' + (fulfillment === 'mesa' ? 'true' : 'false') + '">A la mesa</button>';
    html += '</div>';
    html += '<div class="fulfillment-detail pickup-info' + (fulfillment === 'retiro' ? ' show' : '') + '" id="pickup-info">';
    html += '<p>Retira tu pedido en <strong>' + escHtml(PICKUP.address) + '</strong>.</p>';
    html += '<a href="' + PICKUP.maps + '" target="_blank" rel="noopener noreferrer">Ver ubicación en Google Maps</a>';
    html += '</div>';
    html += '<div class="fulfillment-detail delivery-zone-select' + (fulfillment === 'delivery' ? ' show' : '') + '" id="dz-select">';
    html += '<label for="dz-dropdown">Zona de delivery</label>';
    html += '<select id="dz-dropdown"><option value="">Selecciona tu zona</option>';
    ZONES.forEach(function (z) {
      html += '<option value="' + escHtml(z.zone) + '"' + (selectedDeliveryZone === z.zone ? ' selected' : '') + '>' + escHtml(z.zone) + '</option>';
    });
    html += '</select>';
    html += '<p class="delivery-cost-note">El costo del despacho no está incluido: el restaurante lo confirma por WhatsApp según tu sector.</p>';
    html += '<label for="dz-address">Dirección exacta (calle, número, referencia)</label>';
    html += '<input type="text" id="dz-address" maxlength="140" autocomplete="street-address" enterkeyhint="done" placeholder="Ej.: Los Aromos 123, casa azul" value="' + escHtml(deliveryAddress) + '">';
    html += '</div>';
    html += '<div class="fulfillment-detail table-select' + (fulfillment === 'mesa' ? ' show' : '') + '" id="table-select">';
    html += '<label for="table-dropdown">Número de mesa</label><select id="table-dropdown"><option value="">Selecciona tu mesa</option>';
    for (var table = 1; table <= 9; table++) {
      html += '<option value="' + table + '"' + (String(selectedTable) === String(table) ? ' selected' : '') + '>Mesa ' + table + '</option>';
    }
    html += '</select></div><div class="fulfillment-note" id="local-only-note" role="status"></div>';
    html += '<p class="fulfillment-error" id="fulfillment-error" role="alert"></p></div>';

    // Notes
    html += '<div class="notes-field"><label for="cart-notes">Observaciones opcionales</label>';
    html += '<textarea id="cart-notes" autocomplete="off" placeholder="Ej.: sin cebolla, llamar al llegar..." maxlength="400">' + escHtml(cartNotes) + '</textarea></div>';

    // Totals
    var subtotal = cartTotal();
    html += '<div class="totals" id="cart-totals">';
    html += '<div><span>Subtotal</span><strong>' + fmtPrice(subtotal) + '</strong></div>';
    html += '<div class="total-grand"><span>Total estimado</span><strong id="grand-total">' + fmtPrice(subtotal + (fulfillment === 'delivery' ? deliveryPrice : 0)) + '</strong></div>';
    html += '</div>';

    cartBody.innerHTML = html;
    if (cartFooter) cartFooter.classList.remove('is-hidden');

    // Wire cart events
    $$('[data-qty-key]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        updateQty(btn.dataset.qtyKey, parseInt(btn.dataset.qtyDelta));
      });
    });
    $$('[data-remove-key]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        removeFromCart(btn.dataset.removeKey);
      });
    });
    $$('[data-fulfill]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setFulfillment(btn.dataset.fulfill);
      });
    });
    var dd = $('#dz-dropdown');
    if (dd) dd.addEventListener('change', function () { selectedDeliveryZone = dd.value; updateTotals(); });
    var addressInput = $('#dz-address');
    if (addressInput) addressInput.addEventListener('input', function () { deliveryAddress = addressInput.value; updateWaLink(); });
    var tableDropdown = $('#table-dropdown');
    if (tableDropdown) tableDropdown.addEventListener('change', function () { selectedTable = tableDropdown.value; updateWaLink(); });
    var notes = $('#cart-notes');
    if (notes) notes.addEventListener('input', function () { cartNotes = notes.value; updateWaLink(); });

    updateWaLink();
  }

  function setFulfillment(type) {
    fulfillment = type;
    $$('.seg-btn').forEach(function (b) {
      var active = b.dataset.fulfill === type;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    var dzs = $('#dz-select');
    var tableSelect = $('#table-select');
    var pickupInfo = $('#pickup-info');
    if (pickupInfo) pickupInfo.classList.toggle('show', type === 'retiro');
    if (dzs) dzs.classList.toggle('show', type === 'delivery');
    if (tableSelect) tableSelect.classList.toggle('show', type === 'mesa');
    if (type !== 'delivery') {
      deliveryPrice = 0;
      selectedDeliveryZone = '';
      deliveryAddress = '';
      var dd = $('#dz-dropdown');
      if (dd) dd.value = '';
      var addressInput = $('#dz-address');
      if (addressInput) addressInput.value = '';
    }
    if (type !== 'mesa') {
      selectedTable = '';
      var tableDropdown = $('#table-dropdown');
      if (tableDropdown) tableDropdown.value = '';
    }
    updateTotals();
  }

  function updateTotals() {
    var dd = $('#dz-dropdown');
    if (dd && fulfillment === 'delivery') {
      selectedDeliveryZone = dd.value;
      deliveryPrice = 0; /* el costo de despacho lo confirma el restaurante */
    }
    var gt = $('#grand-total');
    if (gt) gt.textContent = fmtPrice(cartTotal() + deliveryPrice);
    updateWaLink();
  }

  function updateWaLink() {
    var lines = ['[PEDIDO_WEB]', '🧾 *NUEVO PEDIDO WEB*', '*' + window.__BRAND__.name + '*'];
    if (!orderId) orderId = createOrderId();
    lines.push('ID: ' + orderId);
    lines.push('ORIGEN: PAGINA_WEB');
    lines.push('FECHA_CHILE: ' + formatChileDateTime(new Date()));
    lines.push('\n*PRODUCTOS*');
    cart.forEach(function (item, i) {
      var protein = item.variant ? item.variant + ' — ' : '';
      var catName = categoryNameOf(item);
      var line = (i + 1) + '. ' + item.qty + ' × ' + protein + item.name + (catName ? ' (' + catName + ')' : '') + ' — ' + fmtPrice(item.price * item.qty);
      lines.push(line);
    });
    var subtotal = cartTotal();
    lines.push('\n*ENTREGA*');
    if (fulfillment === 'delivery') {
      lines.push('MODALIDAD: DELIVERY');
      if (selectedDeliveryZone) lines.push('ZONA: ' + selectedDeliveryZone);
      if (deliveryAddress.trim()) lines.push('DIRECCION: ' + deliveryAddress.trim());
    } else if (fulfillment === 'mesa') {
      lines.push('MODALIDAD: MESA');
      if (selectedTable) lines.push('MESA: ' + selectedTable);
    } else {
      lines.push('MODALIDAD: RETIRO_LOCAL');
    }
    lines.push('\n*RESUMEN*');
    lines.push('Subtotal: ' + fmtPrice(subtotal));
    if (fulfillment === 'delivery') {
      lines.push('Costo de delivery: A CONFIRMAR POR EL RESTAURANTE');
      lines.push('*TOTAL ESTIMADO (sin despacho): ' + fmtPrice(subtotal) + '*');
    } else {
      lines.push('*TOTAL ESTIMADO: ' + fmtPrice(subtotal) + '*');
    }
    if (cartNotes.trim()) {
      lines.push('\n*OBSERVACIONES*');
      lines.push(cartNotes.trim());
    }
    lines.push('\nESTADO: PENDIENTE_CONFIRMACION');
    lines.push('Quedo atento/a a la confirmación del restaurante.');
    lines.push('[/PEDIDO_WEB]');
    var text = encodeURIComponent(lines.join('\n'));
    updateLocalOnlyNote();
    var cartWaBtn = $('#cart-wa-btn');
    if (cartWaBtn) {
      var valid = validateFulfillment(false);
      cartWaBtn.href = valid ? 'https://wa.me/' + window.__BRAND__.phone + '?text=' + text : '#';
      cartWaBtn.setAttribute('aria-disabled', valid ? 'false' : 'true');
    }
  }

  /* Productos que solo se sirven en las mesas del local (badge "local"). */
  function localOnlyItems() {
    return cart.filter(function (item) {
      var product = PRODUCTS.find(function (p) { return p.id === item.id; });
      return product && (product.badges || []).indexOf('local') > -1;
    });
  }

  function localOnlyMessage() {
    var names = [];
    localOnlyItems().forEach(function (item) { if (names.indexOf(item.name) < 0) names.push(item.name); });
    if (!names.length || fulfillment === 'mesa') return '';
    return (names.length > 1 ? 'Estos platos se sirven solo en el local: ' : 'Este plato se sirve solo en el local: ') + names.join(', ') +
      '. No está disponible para retiro ni delivery.';
  }

  function updateLocalOnlyNote() {
    var note = $('#local-only-note');
    if (!note) return;
    var message = localOnlyMessage();
    if (!message) { note.innerHTML = ''; note.classList.remove('show'); return; }
    note.innerHTML = '<p>' + escHtml(message) + ' Cambia a <strong>A la mesa</strong> o elimina el plato del pedido.</p>' +
      '<button type="button" class="btn btn--outline" id="local-only-switch">Cambiar a pedido a la mesa</button>';
    note.classList.add('show');
    var switchBtn = $('#local-only-switch');
    if (switchBtn) switchBtn.addEventListener('click', function () { setFulfillment('mesa'); });
  }

  function validateFulfillment(showMessage) {
    var message = '';
    if (localOnlyMessage()) {
      message = 'Hay platos solo en el local: elige "A la mesa" o elimínalos del pedido.';
    } else if (fulfillment === 'delivery' && cartTotal() < window.__BRAND__.deliveryMin) {
      message = 'El pedido mínimo para delivery es ' + fmtPrice(window.__BRAND__.deliveryMin) + '.';
    } else if (fulfillment === 'delivery' && !selectedDeliveryZone) {
      message = 'Selecciona una zona de delivery.';
    } else if (fulfillment === 'delivery' && !deliveryAddress.trim()) {
      message = 'Ingresa tu dirección exacta para el delivery.';
    } else if (fulfillment === 'mesa' && !selectedTable) {
      message = 'Selecciona tu número de mesa.';
    }
    var error = $('#fulfillment-error');
    if (error) error.textContent = showMessage ? message : '';
    if (message && showMessage) showToast(message);
    return !message;
  }

  /* ═══ VARIANT SELECTOR ═══ */
  function openVariantSheet(productId) {
    var product = PRODUCTS.find(function (p) { return p.id === productId; });
    if (!product || !product.variants) return;
    currentProduct = product;
    customState = null;
    var variantTitle = $('#variant-title');
    var variantBody = $('#variant-body');
    var variantConfirm = $('#variant-confirm');
    if (variantTitle) variantTitle.textContent = product.variants.title;
    if (variantConfirm) variantConfirm.textContent = 'Agregar al pedido';

    var html = '';
    if (product.variants.required) {
      html += '<p class="variant-required">* Selección obligatoria</p>';
    }
    html += '<div class="variant-options">';
    product.variants.options.forEach(function (opt, i) {
      var priceLabel = opt.price ? ' — ' + fmtPrice(opt.price) : '';
      html += '<button type="button" class="variant-opt" data-idx="' + i + '" aria-pressed="false">';
      html += '<span class="variant-opt__radio"></span>';
      html += '<span class="variant-opt__label">' + escHtml(opt.label) + '</span>';
      if (priceLabel) html += '<span class="variant-opt__price">' + priceLabel + '</span>';
      html += '</button>';
    });
    html += '</div>';
    html += '<p class="variant-error" id="variant-error">Selecciona una opción para continuar</p>';

    if (variantBody) variantBody.innerHTML = html;

    $$('#variant-body .variant-opt').forEach(function (btn) {
      btn.addEventListener('click', function () {
        $$('#variant-body .variant-opt').forEach(function (o) { o.classList.remove('selected'); });
        btn.classList.add('selected');
        $$('#variant-body .variant-opt').forEach(function (o) { o.setAttribute('aria-pressed', o === btn ? 'true' : 'false'); });
        var err = $('#variant-error');
        if (err) err.classList.remove('show');
      });
    });

    openSheet($('#variant-sheet'));
  }

  function openCustomizer(productId) {
    var product = PRODUCTS.find(function (p) { return p.id === productId; });
    if (!product || !product.customizer || !product.customizer.steps) return;
    currentProduct = product;
    customState = { step: 0, selections: {} };
    product.customizer.steps.forEach(function (step) {
      customState.selections[step.key] = [];
    });
    renderCustomStep();
    openSheet($('#variant-sheet'));
  }

  function customCountLabel(n, step) {
    if (step.required === false) {
      return n + ' de hasta ' + step.count + ' seleccionada' + (n === 1 ? '' : 's');
    }
    return n + ' de ' + step.count + ' seleccionada' + (step.count === 1 ? '' : 's');
  }

  function renderCustomStep() {
    if (!currentProduct || !currentProduct.customizer || !customState) return;
    var steps = currentProduct.customizer.steps;
    var step = steps[customState.step];
    var selected = customState.selections[step.key] || [];
    var variantTitle = $('#variant-title');
    var variantBody = $('#variant-body');
    var variantConfirm = $('#variant-confirm');
    if (variantTitle) variantTitle.textContent = currentProduct.name;

    var helper = step.helperText
      ? step.helperText
      : (step.type === 'multiple'
        ? 'Selecciona exactamente ' + step.count + ' opciones.'
        : 'Selecciona una opción.');
    var progressPct = Math.round(((customState.step + 1) / steps.length) * 100);
    var html = '<div class="custom-progress" aria-label="Paso ' + (customState.step + 1) + ' de ' + steps.length + '">';
    html += '<div class="custom-progress__meta"><span>Paso ' + (customState.step + 1) + ' de ' + steps.length + '</span><strong>' + escHtml(step.title) + '</strong></div>';
    html += '<div class="custom-progress__track"><span style="width:' + progressPct + '%"></span></div></div>';
    html += '<p class="custom-step__help">' + helper + '</p>';
    html += '<div class="custom-options custom-options--' + step.type + '">';
    step.options.forEach(function (option, index) {
      var isSelected = selected.indexOf(option) > -1;
      html += '<button type="button" class="custom-opt' + (isSelected ? ' selected' : '') + '" data-custom-option="' + index + '" aria-pressed="' + (isSelected ? 'true' : 'false') + '">';
      html += '<span class="custom-opt__marker" aria-hidden="true"></span><span>' + escHtml(option) + '</span></button>';
    });
    html += '</div>';
    html += '<div class="custom-step__status"><span id="custom-count">' + customCountLabel(selected.length, step) + '</span>';
    if (customState.step > 0) html += '<button type="button" class="custom-back" id="custom-back">← Volver al paso anterior</button>';
    html += '</div>';
    html += '<p class="variant-error" id="variant-error" role="alert">Completa la selección indicada para continuar.</p>';
    if (variantBody) variantBody.innerHTML = html;
    if (variantConfirm) variantConfirm.textContent = customState.step === steps.length - 1 ? 'Agregar al pedido' : 'Continuar';

    $$('#variant-body [data-custom-option]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var option = step.options[parseInt(btn.dataset.customOption)];
        var values = customState.selections[step.key];
        var existingIndex = values.indexOf(option);
        if (step.type === 'single') {
          customState.selections[step.key] = [option];
        } else if (existingIndex > -1) {
          values.splice(existingIndex, 1);
        } else if (values.length < step.count) {
          values.push(option);
        } else {
          showToast('Puedes elegir hasta ' + step.count + ' opciones.');
          return;
        }
        var updated = customState.selections[step.key];
        $$('#variant-body [data-custom-option]').forEach(function (choice) {
          var choiceOption = step.options[parseInt(choice.dataset.customOption)];
          var active = updated.indexOf(choiceOption) > -1;
          choice.classList.toggle('selected', active);
          choice.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        var count = $('#custom-count');
        if (count) count.textContent = customCountLabel(updated.length, step);
        var error = $('#variant-error');
        if (error) error.classList.remove('show');
      });
    });

    var back = $('#custom-back');
    if (back) back.addEventListener('click', function () {
      customState.step--;
      renderCustomStep();
    });
  }

  function confirmVariant() {
    if (currentProduct && currentProduct.customizer && customState) {
      var steps = currentProduct.customizer.steps;
      var step = steps[customState.step];
      var selectedCustom = customState.selections[step.key] || [];
      if (step.required !== false && selectedCustom.length !== step.count) {
        var customError = $('#variant-error');
        if (customError) customError.classList.add('show');
        return;
      }
      if (customState.step < steps.length - 1) {
        customState.step++;
        renderCustomStep();
        return;
      }
      var sel = customState.selections;
      var choiceParts = [];
      steps.forEach(function (s) {
        var values = sel[s.key];
        if (values && values.length) {
          choiceParts.push((s.label || s.title) + ': ' + values.join(', '));
        }
      });
      var choiceLabel = choiceParts.join(' · ');
      addToCart(currentProduct, choiceLabel, currentProduct.price);
      closeSheet($('#variant-sheet'));
      currentProduct = null;
      customState = null;
      return;
    }

    var selected = $('#variant-body .variant-opt.selected');
    if (!selected && currentProduct && currentProduct.variants && currentProduct.variants.required) {
      var err = $('#variant-error');
      if (err) err.classList.add('show');
      return;
    }
    if (selected && currentProduct) {
      var idx = parseInt(selected.dataset.idx);
      var opt = currentProduct.variants.options[idx];
      addToCart(currentProduct, opt.label, opt.price || currentProduct.price);
    } else if (currentProduct) {
      addToCart(currentProduct, null, null);
    }
    closeSheet($('#variant-sheet'));
    currentProduct = null;
  }

  /* ═══ RESERVATIONS & EVENTS ═══ */
  function buildReservationUrl(data) {
    var lines = [
      '[RESERVA_WEB]',
      '📅 *NUEVA SOLICITUD DE RESERVA*',
      '*' + window.__BRAND__.name + '*',
      'ID: ' + createReservationId(),
      'ORIGEN: PAGINA_WEB',
      'ENVIADA_CHILE: ' + formatChileDateTime(new Date()),
      '',
      '*DATOS DE LA RESERVA*',
      'NOMBRE: ' + data.name,
      'WHATSAPP: ' + data.phone,
      'PERSONAS: ' + data.guests,
      'FECHA_SOLICITADA: ' + formatDateForMessage(data.date),
      'HORA_SOLICITADA: ' + data.time,
      'OCASION: ' + data.eventType
    ];
    if (data.notes) {
      lines.push('OBSERVACIONES: ' + data.notes);
    }
    lines.push('', 'ESTADO: PENDIENTE_CONFIRMACION');
    lines.push('Nota: la solicitud queda sujeta a disponibilidad y confirmación del restaurante.');
    lines.push('[/RESERVA_WEB]');
    return 'https://wa.me/' + window.__BRAND__.phone + '?text=' + encodeURIComponent(lines.join('\n'));
  }

  function initReservations() {
    var form = $('#reservation-form');
    if (!form) return;
    var nameInput = $('#reservation-name');
    var guestsInput = $('#reservation-guests');
    var dateInput = $('#reservation-date');
    var timeInput = $('#reservation-time');
    var phoneInput = $('#reservation-phone');
    var feedback = $('#reservation-feedback');

    // Límites de la solicitud. Para grupos mayores se invita a escribir por WhatsApp.
    var MAX_GUESTS = 20;
    var MAX_DAYS_AHEAD = 365;
    var LAST_SLOT_MIN = 23 * 60 + 30;

    function addDaysISO(iso, days) {
      var p = iso.split('-');
      var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] + days));
      return d.toISOString().slice(0, 10);
    }

    function setLimits() {
      var today = chileDateISO();
      if (dateInput) { dateInput.min = today; dateInput.max = addDaysISO(today, MAX_DAYS_AHEAD); }
      if (guestsInput) { guestsInput.min = '1'; guestsInput.max = String(MAX_GUESTS); guestsInput.step = '1'; }
    }

    function validateReservation() {
      setLimits();
      var msg;

      if (nameInput) {
        var nm = cleanText(nameInput.value, 80);
        msg = (nm.length < 2 || !/[A-Za-zÀ-ÿ]/.test(nm)) ? 'Ingresa tu nombre y apellido.' : '';
        nameInput.setCustomValidity(msg);
      }

      if (phoneInput) {
        var raw = phoneInput.value.trim();
        var digits = raw.replace(/\D/g, '');
        msg = (!/^[0-9 +()\-]+$/.test(raw) || digits.length < 8 || digits.length > 15) ? 'Ingresa un número de WhatsApp válido, solo con números.' : '';
        phoneInput.setCustomValidity(msg);
      }

      if (guestsInput) {
        var g = guestsInput.value === '' ? NaN : Number(guestsInput.value);
        msg = '';
        if (!isNaN(g)) {
          if (g < 1 || g !== Math.floor(g)) msg = 'Ingresa una cantidad de personas válida.';
          else if (g > MAX_GUESTS) msg = 'Para grupos de más de ' + MAX_GUESTS + ' personas, escríbenos directamente por WhatsApp.';
        }
        guestsInput.setCustomValidity(msg);
      }

      var today = chileDateISO();
      if (dateInput) {
        msg = '';
        if (dateInput.value) {
          if (dateInput.value < today) msg = 'Elige una fecha desde hoy en adelante.';
          else if (dateInput.value > addDaysISO(today, MAX_DAYS_AHEAD)) msg = 'Elige una fecha dentro del próximo año.';
        }
        dateInput.setCustomValidity(msg);
      }

      if (timeInput) {
        msg = '';
        if (timeInput.value && dateInput && dateInput.value === today) {
          var now = chileParts(new Date());
          var nowMin = parseInt(now.hour, 10) * 60 + parseInt(now.minute, 10);
          var tp = timeInput.value.split(':');
          var slotMin = parseInt(tp[0], 10) * 60 + parseInt(tp[1], 10);
          if (nowMin > LAST_SLOT_MIN) msg = 'Ya no quedan horarios para hoy. Elige otra fecha.';
          else if (slotMin <= nowMin) msg = 'Esa hora ya pasó. Elige una hora posterior.';
        }
        timeInput.setCustomValidity(msg);
      }
    }

    setLimits();

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      validateReservation();
      if (!form.checkValidity()) {
        form.reportValidity();
        if (feedback) feedback.textContent = 'Revisa los campos marcados para continuar.';
        return;
      }

      var data = {
        name: cleanText($('#reservation-name').value, 80),
        phone: cleanText($('#reservation-phone').value, 20),
        guests: cleanText($('#reservation-guests').value, 3),
        date: cleanText($('#reservation-date').value, 10),
        time: cleanText($('#reservation-time').value, 5),
        eventType: cleanText($('#reservation-type').value, 80),
        notes: cleanText($('#reservation-notes').value, 500)
      };
      var url = buildReservationUrl(data);
      if (feedback) feedback.textContent = 'Solicitud preparada. WhatsApp se abrirá para enviarla al restaurante.';
      // Con "noopener" window.open siempre devuelve null; un enlace abre WhatsApp una sola vez.
      var link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });

    form.addEventListener('input', function () {
      validateReservation();
      if (feedback) feedback.textContent = '';
    });
    form.addEventListener('change', validateReservation);
  }

  function buildEventQuoteUrl(service) {
    var selectedService = cleanText(service || 'Por definir', 100);
    var lines = [
      '✨ *CONSULTA DE EVENTO*',
      '*' + window.__BRAND__.name + '*',
      'ORIGEN: PAGINA_WEB',
      'SERVICIO: ' + selectedService,
      '',
      'Quisiera conocer disponibilidad, condiciones y una propuesta para mi evento.'
    ];
    return 'https://wa.me/' + window.__BRAND__.phone + '?text=' + encodeURIComponent(lines.join('\n'));
  }

  function initEventServices() {
    $$('[data-event-service]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        var service = link.dataset.eventService || 'Por definir';
        window.open(buildEventQuoteUrl(service), '_blank', 'noopener,noreferrer');
      });
    });
  }

  /* ═══ SHEET OPEN/CLOSE ═══ */
  function hasOpenSheet() {
    return !!document.querySelector('.bottom-sheet.open');
  }

  function openSheet(sheet) {
    var overlay = $('#overlay');
    if (!sheet) return;
    lastFocusedElement = document.activeElement;
    if (overlay) overlay.classList.add('open');
    if (overlay) overlay.setAttribute('aria-hidden', 'false');
    sheet.classList.add('open');
    sheet.setAttribute('aria-hidden', 'false');
    sheet.removeAttribute('inert');
    document.body.style.overflow = 'hidden';
    var closeButton = sheet.querySelector('.bs-close');
    if (closeButton) setTimeout(function () { closeButton.focus(); }, 0);
  }

  function closeSheet(sheet) {
    var overlay = $('#overlay');
    if (sheet) {
      sheet.classList.remove('open');
      sheet.setAttribute('aria-hidden', 'true');
      sheet.setAttribute('inert', '');
    }
    if (!hasOpenSheet()) {
      if (overlay) {
        overlay.classList.remove('open');
        overlay.setAttribute('aria-hidden', 'true');
      }
      document.body.style.overflow = '';
      if (lastFocusedElement && document.contains(lastFocusedElement) && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
      lastFocusedElement = null;
    }
  }

  function handleAdd(productId) {
    var product = PRODUCTS.find(function (p) { return p.id === productId; });
    if (!product) return;
    if (product.customizer) {
      openCustomizer(productId);
    } else if (product.variants) {
      openVariantSheet(productId);
    } else {
      addToCart(product, null, null);
    }
  }

  /* ═══ FICHA DE PRODUCTO ═══
     Al tocar una tarjeta se abre un <dialog> con foto (si la hay), descripción, precio y acciones.
     La URL queda como ?producto=ID para poder compartir el plato. */
  var pdTimer;

  function productPriceInfo(p) {
    if (p.variants && p.variants.options && p.variants.options.some(function (o) { return o.price; })) {
      return { from: true, value: Math.min.apply(null, p.variants.options.map(function (o) { return o.price || p.price; })) };
    }
    return { from: false, value: p.price };
  }

  function setProductParam(id) {
    try {
      var url = new URL(window.location.href);
      if (id === null) url.searchParams.delete('producto'); else url.searchParams.set('producto', String(id));
      history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch (e) { /* sin historial: no pasa nada */ }
  }

  /* Restaura la URL y el scroll de la página. Es idempotente: se llama al cerrar y también desde el evento close. */
  function releaseProductDetail() {
    setProductParam(null);
    if (!hasOpenSheet()) document.body.style.overflow = '';
  }

  function closeProductDetail() {
    var dlg = $('#product-dialog');
    if (dlg && dlg.open) dlg.close();
    releaseProductDetail();
  }

  function openProductDetail(productId, photoFile) {
    var dlg = $('#product-dialog');
    var box = $('#pd-content');
    var p = PRODUCTS.find(function (x) { return x.id === productId; });
    if (!dlg || !box || !p || typeof dlg.showModal !== 'function') return;

    var cat = CATEGORIES.find(function (c) { return c.id === p.catId; });
    var gallery = PRODUCT_GALLERY[p.id];
    var photo = gallery ? [gallery[0][1], gallery[0][2]] : PRODUCT_PHOTOS[p.id];
    var hasChooser = !!(p.variants || p.customizer);
    var info = productPriceInfo(p);
    var badgeMap = { vegano: 'Vegano', vegetariano: 'Vegetariano', personalizable: 'Personalizable', local: 'Solo en el local' };

    var html = '';
    if (photo) {
      html += '<div class="pd__photo"><img src="assets/img/' + photo[0] + '.webp" alt="' + escHtml(gallery ? gallery[0][0] : p.name) + '" width="900" height="' + (gallery ? 675 : 600) + '" decoding="async">';
      if (gallery) html += '<span class="pd__photo-label" id="pd-photo-label">' + escHtml(gallery[0][0]) + '</span>';
      html += '</div>';
      if (gallery) {
        html += '<div class="pd__thumbs" role="group" aria-label="Fotos de ' + escHtml(p.name) + '">';
        gallery.forEach(function (g, i) {
          html += '<button type="button" class="pd__thumb' + (i === 0 ? ' is-active' : '') + '" data-i="' + i + '" aria-pressed="' + (i === 0 ? 'true' : 'false') + '" aria-label="Ver foto de ' + escHtml(g[0]) + '">' +
            '<img src="assets/img/' + g[1] + '-t.webp" alt="" width="200" height="150" loading="lazy" decoding="async"><span>' + escHtml(g[0]) + '</span></button>';
        });
        html += '</div>';
      }
    }
    html += '<div class="pd__body' + (photo ? '' : ' pd__body--nophoto') + '">';
    if (cat) html += '<p class="pd__eyebrow">' + escHtml(cat.name) + '</p>';
    html += '<h2 class="pd__title" id="pd-title">' + escHtml(p.name) + '</h2>';
    html += '<div class="pd__pricebar"><span class="pd__price">' + (info.from ? '<small>Desde</small> ' : '') + fmtPrice(info.value) + '</span>';
    (p.badges || []).forEach(function (b) {
      html += '<span class="badge badge--' + b + '">' + (badgeMap[b] || b) + '</span>';
    });
    html += '</div>';
    if (p.desc) html += '<p class="pd__desc">' + escHtml(p.desc) + '</p>';

    if (p.variants && p.variants.options && p.variants.options.length) {
      html += '<div class="pd__options"><h3>' + escHtml(p.variants.title || 'Opciones') + '</h3><ul>';
      p.variants.options.forEach(function (o) {
        html += '<li><span>' + escHtml(o.label) + '</span>' + (o.price ? '<span class="pd__opt-price">' + fmtPrice(o.price) + '</span>' : '') + '</li>';
      });
      html += '</ul></div>';
    }
    if (p.customizer && p.customizer.steps) {
      var labels = p.customizer.steps.map(function (s) { return s.label; }).filter(Boolean);
      if (labels.length) html += '<p class="pd__note">Lo armas a tu gusto: ' + escHtml(labels.join(', ').toLowerCase()) + '.</p>';
    }

    var wa = 'https://wa.me/' + window.__BRAND__.phone + '?text=' + encodeURIComponent('Hola La Terraza de Lupita 👋 Vengo desde la carta digital y quisiera consultar por: ' + p.name + '.');
    html += '<div class="pd__actions">';
    html += '<button type="button" class="pd__add" id="pd-add">' + (hasChooser ? 'Elegir opciones' : 'Agregar al pedido') + '</button>';
    html += '<a class="pd__wa" href="' + wa + '" target="_blank" rel="noopener noreferrer">Consultar por WhatsApp ↗</a>';
    html += '</div></div>';

    box.innerHTML = html;
    if (photo) {
      var img = box.querySelector('.pd__photo img');
      if (img) img.style.objectPosition = '50% ' + photo[1] + '%';
      var frame = box.querySelector('.pd__photo');
      if (frame && gallery) frame.style.aspectRatio = '4 / 3';
    }
    if (gallery) {
      var thumbs = box.querySelectorAll('.pd__thumb');
      Array.prototype.forEach.call(thumbs, function (t) {
        t.addEventListener('click', function () {
          var g = gallery[parseInt(t.getAttribute('data-i'), 10)];
          var main = box.querySelector('.pd__photo img');
          var label = $('#pd-photo-label');
          main.src = 'assets/img/' + g[1] + '.webp';
          main.alt = g[0];
          main.style.objectPosition = '50% ' + g[2] + '%';
          if (label) label.textContent = g[0];
          Array.prototype.forEach.call(thumbs, function (o) {
            var on = o === t;
            o.classList.toggle('is-active', on);
            o.setAttribute('aria-pressed', on ? 'true' : 'false');
          });
        });
      });
    }

    if (gallery && photoFile) {
      var startThumb = null;
      gallery.forEach(function (g, i) { if (g[1] === photoFile) startThumb = box.querySelectorAll('.pd__thumb')[i]; });
      if (startThumb) startThumb.click();
    }

    var add = $('#pd-add');
    if (add) add.addEventListener('click', function () {
      if (hasChooser) { closeProductDetail(); handleAdd(p.id); return; }
      addToCart(p, null, null);
      var n = cart.reduce(function (s, c) { return c.id === p.id ? s + c.qty : s; }, 0);
      add.textContent = '✓ Agregado · ' + n + ' en tu pedido';
      add.classList.add('is-done');
      clearTimeout(pdTimer);
      pdTimer = setTimeout(function () { add.textContent = 'Agregar otro'; add.classList.remove('is-done'); }, 2200);
    });

    dlg.scrollTop = 0;
    if (!dlg.open) dlg.showModal();
    document.body.style.overflow = 'hidden';
    setProductParam(p.id);
  }

  function initProductDetail() {
    var dlg = $('#product-dialog');
    if (!dlg || typeof dlg.showModal !== 'function') return;

    dlg.addEventListener('cancel', releaseProductDetail);   /* tecla Esc */
    dlg.addEventListener('close', function () { if (!dlg.open) releaseProductDetail(); });
    dlg.addEventListener('click', function (event) { if (event.target === dlg) closeProductDetail(); });
    var closeBtn = $('#pd-close');
    if (closeBtn) closeBtn.addEventListener('click', closeProductDetail);

    /* Tarjetas de la carta: el nombre o cualquier zona libre de la tarjeta abre la ficha. */
    var menu = $('#menu-sections');
    if (menu) menu.addEventListener('click', function (event) {
      var card = event.target.closest('.product-card');
      if (!card) return;
      if (!event.target.closest('[data-detail]') && event.target.closest('button, a, input, select, textarea')) return;
      openProductDetail(parseInt(card.getAttribute('data-pid'), 10));
    });

    /* Favoritos: la foto y el nombre abren la ficha del mismo plato. */
    $$('.showcase__card').forEach(function (card) {
      var btn = card.querySelector('[data-fav-add]');
      if (!btn) return;
      var id = parseInt(btn.getAttribute('data-fav-add'), 10);
      card.classList.add('is-openable');
      Array.prototype.forEach.call(card.querySelectorAll('.showcase__img, h3'), function (el) {
        el.addEventListener('click', function () { openProductDetail(id); });
      });
    });

    var q = new URLSearchParams(window.location.search).get('producto');
    if (q && /^\d+$/.test(q)) setTimeout(function () { openProductDetail(parseInt(q, 10)); }, 350);
  }

  /* ═══ SEARCH ═══ */
  function handleSearch() {
    var input = $('#menu-search');
    if (!input) return;
    var q = normalizeSearch(input.value);
    var tokens = q ? q.split(' ') : [];
    var sections = $$('#menu-sections .menu-section');
    var totalVisible = 0;

    sections.forEach(function (sec) {
      var cards = sec.querySelectorAll('.product-card');
      var sectionVisible = 0;
      cards.forEach(function (card) {
        var text = normalizeSearch(searchableText(card));
        var textNum = plainPrices(text);
        // Coincide si aparece la frase completa, o si aparecen todas las palabras (en cualquier orden).
        // Los precios se buscan con o sin "$" y puntos: "5990", "5.990" y "$5.990" dan el mismo resultado.
        var match = !q || text.indexOf(q) > -1 || text.replace(/ /g, '').indexOf(q.replace(/ /g, '')) > -1 ||
          tokens.every(function (t) {
            var tn = plainPrices(t);
            return text.indexOf(t) > -1 || (tn.length > 0 && textNum.indexOf(tn) > -1);
          });
        card.style.display = match ? '' : 'none';
        if (match) sectionVisible++;
      });
      sec.style.display = sectionVisible > 0 ? '' : 'none';
      totalVisible += sectionVisible;
    });

    var resultCount = $('#result-count');
    if (resultCount) {
      resultCount.classList.toggle('is-empty', !!q && totalVisible === 0);
      if (!q) resultCount.textContent = '';
      else if (totalVisible === 0) resultCount.textContent = 'No encontramos resultados para “' + input.value.trim() + '”. Prueba con otra palabra (por ejemplo: mechada, vegano o queso) o escríbenos por WhatsApp.';
      else resultCount.textContent = totalVisible + ' resultado' + (totalVisible !== 1 ? 's' : '');
    }
  }

  /* "$5.990" -> "5990" (quita el signo y el punto de miles). */
  function plainPrices(value) {
    return String(value || '').replace(/(\d)\.(?=\d{3}(\D|$))/g, '$1').replace(/\$/g, '');
  }

  /* Texto en el que se busca: nombre, precio, descripción y etiquetas. Se excluye el texto de los botones ("Agregar", "Elegir"). */
  function searchableText(card) {
    return Array.prototype.map.call(card.querySelectorAll('h4, .product-card__price, .product-card__desc, .badge'), function (el) {
      return el.textContent;
    }).join(' ');
  }

  /* Favoritos: el botón abre el mismo selector que la carta; en la Chorri Plancha lleva a sus opciones. */
  function preselectVariant(label) {
    $$('#variant-body .variant-opt').forEach(function (opt) {
      var l = opt.querySelector('.variant-opt__label');
      if (l && l.textContent === label) opt.click();
    });
  }

  function initFavorites() {
    $$('[data-fav-add]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        handleAdd(parseInt(btn.dataset.favAdd, 10));
        if (btn.dataset.favOpt) preselectVariant(btn.dataset.favOpt);
      });
    });
    $$('[data-fav-scroll]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var input = $('#menu-search');
        if (input && input.value) { input.value = ''; handleSearch(); }
        var card = document.querySelector('.product-card[data-pid="' + btn.dataset.favScroll + '"]');
        if (!card) return;
        var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        card.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
        card.classList.add('is-spotlight');
        setTimeout(function () { card.classList.remove('is-spotlight'); }, 2400);
      });
    });
  }

  /* Minúsculas, sin tildes y con espacios simples, para que "camaron" encuentre "Camarón". */
  function normalizeSearch(value) {
    return String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim();
  }

  /* ═══ TOAST ═══ */
  var toastTimeout;
  function showToast(msg) {
    var toast = $('#toast');
    if (!toast) return;
    toast.textContent = msg;
    // Con el carrito o una selección abierta, el aviso va arriba para no taparle los botones
    toast.classList.toggle('toast--top', !!document.querySelector('.bottom-sheet.open'));
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(function () { toast.classList.remove('show'); }, 2200);
  }

  /* ═══ CATEGORY NAVIGATION ═══ */
  function initCategoryNav() {
    var links = $$('.cat-link');
    var catNavWrap = $('#cat-nav-wrap');

    links.forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        var target = document.getElementById(link.dataset.cat);
        if (target && catNavWrap) {
          var offset = catNavWrap.offsetHeight + 12;
          window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
        }
      });
    });

    // Scroll spy
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.id;
          links.forEach(function (l) { l.classList.toggle('active', l.dataset.cat === id); });
          var activeLink = document.querySelector('.cat-link[data-cat="' + id + '"]');
          if (activeLink) activeLink.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 });

    $$('#menu-sections .menu-section').forEach(function (sec) { observer.observe(sec); });

    // Shadow on scroll
    window.addEventListener('scroll', function () {
      if (catNavWrap) catNavWrap.classList.toggle('scrolled', window.scrollY > 300);
    }, { passive: true });
  }

  /* ═══ GALERÍA: filtros por categoría, "ver más" y ficha del producto al tocar una foto ═══ */
  function initGallery() {
    var grid = $('#gallery-grid');
    var filters = $('#gal-filters');
    var moreBtn = $('#gal-more');
    var countEl = $('#gal-count');
    if (!grid || !filters || !moreBtn) return;

    var mobile = window.matchMedia && window.matchMedia('(max-width: 720px)').matches;
    var PAGE = mobile ? 6 : 8;
    var current = 'todo';
    var shown = PAGE;

    var items = GALLERY.map(function (g) {
      var p = PRODUCTS.find(function (x) { return x.id === g[2]; });
      var cat = p && CATEGORIES.find(function (c) { return c.id === p.catId; });
      return { file: g[0], name: g[1], pid: g[2], w: g[3], catId: p ? p.catId : '', catName: cat ? cat.name : '', local: !!(p && (p.badges || []).indexOf('local') > -1) };
    });

    var cats = [];
    items.forEach(function (it) { if (it.catId && !cats.some(function (c) { return c.id === it.catId; })) cats.push({ id: it.catId, name: it.catName }); });

    function countOf(id) { return id === 'todo' ? items.length : items.filter(function (it) { return it.catId === id; }).length; }

    function renderFilters() {
      var html = '';
      [{ id: 'todo', name: 'Todo' }].concat(cats).forEach(function (c) {
        html += '<button type="button" class="gal-chip' + (c.id === current ? ' is-active' : '') + '" data-gcat="' + c.id + '" aria-pressed="' + (c.id === current) + '">' +
          escHtml(c.name) + ' <span>' + countOf(c.id) + '</span></button>';
      });
      filters.innerHTML = html;
    }

    function render(animateFrom) {
      var list = items.filter(function (it) { return current === 'todo' || it.catId === current; });
      var visible = list.slice(0, shown);
      var html = '';
      visible.forEach(function (it, i) {
        var base = 'assets/img/' + it.file;
        html += '<button type="button" class="gallery-item' + (animateFrom !== undefined && i >= animateFrom ? ' is-new' : '') + '" data-gpid="' + it.pid + '" data-gfile="' + it.file + '" aria-haspopup="dialog" aria-label="Ver ' + escHtml(it.name) + '">' +
          '<img src="' + base + '.webp" srcset="' + base + '-480.webp 480w, ' + base + '-640.webp 640w, ' + base + '.webp ' + it.w + 'w" sizes="(max-width: 700px) 50vw, (max-width: 1080px) 33vw, 260px" alt="' + escHtml(it.name) + '" width="900" height="1125" loading="lazy" decoding="async">' +
          (it.local ? '<span class="gallery-item__badge">Solo en el local</span>' : '') +
          '<span class="gallery-item__cap"><b>' + escHtml(it.name) + '</b><small>' + escHtml(it.catName) + '</small></span></button>';
      });
      grid.innerHTML = html;
      var rest = list.length - visible.length;
      moreBtn.hidden = rest <= 0;
      moreBtn.textContent = 'Ver más fotos (' + rest + ')';
      if (countEl) countEl.textContent = 'Mostrando ' + visible.length + ' de ' + list.length + ' fotos';
    }

    filters.addEventListener('click', function (e) {
      var b = e.target.closest('[data-gcat]');
      if (!b) return;
      current = b.getAttribute('data-gcat');
      shown = PAGE;
      renderFilters();
      render();
    });
    moreBtn.addEventListener('click', function () {
      var before = shown;
      shown += PAGE;
      render(before);
      var first = grid.querySelectorAll('.gallery-item')[before];
      if (first) first.focus({ preventScroll: true });
    });
    grid.addEventListener('click', function (e) {
      var b = e.target.closest('[data-gpid]');
      if (b) openProductDetail(parseInt(b.getAttribute('data-gpid'), 10), b.getAttribute('data-gfile'));
    });

    renderFilters();
    render();
  }

  /* ═══ SPLASH ═══ */
  function initSplash() {
    var splash = $('#splash');
    if (!splash) return;
    var dismiss = function () { splash.classList.add('done'); };
    // Se retira en cuanto la página terminó de cargar, pero se deja un mínimo de 0,7 s desde que
    // empezó la visita para que la marca alcance a verse (antes cubría el contenido 2,2 s siempre).
    // Se retira en cuanto la carta ya está armada (DOM listo), sin esperar a que terminen de bajar todas las
    // fotos: con señal lenta el visitante ya puede ver y pedir (antes esperaba al evento "load", hasta 3 s).
    var MIN_MS = 700;
    var elapsed = window.performance && performance.now ? performance.now() : MIN_MS;
    setTimeout(dismiss, Math.max(0, MIN_MS - elapsed));
    // Respaldo
    setTimeout(dismiss, 1500);
  }

  /* ═══ HAMBURGER ═══ */
  function initHamburger() {
    var hamburger = $('#hamburger');
    var mobileNav = $('#mobile-nav');
    if (!hamburger || !mobileNav) return;

    hamburger.addEventListener('click', function () {
      var open = hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', open);
      hamburger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      mobileNav.setAttribute('aria-hidden', open ? 'false' : 'true');
      document.body.style.overflow = open ? 'hidden' : '';
    });

    mobileNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.setAttribute('aria-label', 'Abrir menú');
        mobileNav.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      });
    });
  }

  /* ═══ SCROLL PROGRESS ═══ */
  function initScrollProgress() {
    var bar = $('#scroll-progress');
    if (!bar) return;
    window.addEventListener('scroll', function () {
      var scrollTop = window.scrollY;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      bar.style.width = pct + '%';
    }, { passive: true });
  }

  /* ═══ CUSTOM CURSOR ═══ */
  function initCursor() {
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;
    var outer = $('#cursor-outer');
    var inner = $('#cursor-inner');
    if (!outer || !inner) return;
    var moved = false;

    document.addEventListener('mousemove', function (e) {
      if (!moved) { document.body.classList.add('cursor-visible'); moved = true; }
      outer.style.left = e.clientX + 'px';
      outer.style.top = e.clientY + 'px';
      inner.style.left = e.clientX + 'px';
      inner.style.top = e.clientY + 'px';
    }, { passive: true });

    // Magnetic effect
    $$('.magnetic').forEach(function (el) {
      el.addEventListener('mouseover', function () {
        outer.style.width = '56px';
        outer.style.height = '56px';
        outer.style.margin = '-28px 0 0 -28px';
      });
      el.addEventListener('mouseout', function () {
        outer.style.width = '40px';
        outer.style.height = '40px';
        outer.style.margin = '-20px 0 0 -20px';
      });
    });
  }

  /* ═══ REVEAL ON SCROLL ═══ */
  function initReveal() {
    var reveals = $$('.reveal-up');
    if (!reveals.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05 });

    reveals.forEach(function (el) { observer.observe(el); });

    // Safety net: reveal all after 6s
    setTimeout(function () {
      reveals.forEach(function (el) { el.classList.add('visible'); });
    }, 6000);
  }

  /* ═══ "LA CASA EN NÚMEROS": entrada escalonada + contadores ═══ */
  function initCounters() {
    var strip = $('#trust-strip');
    var counters = $$('.counter');
    if (!strip || !counters.length) return;
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Sin JS (o con movimiento reducido) queda el valor real escrito en el HTML
    if (reduced || typeof IntersectionObserver === 'undefined') { strip.classList.add('is-in'); return; }

    counters.forEach(function (el) { el.textContent = (0).toFixed(parseInt(el.dataset.decimals || '0', 10)); });
    strip.classList.add('is-armed');

    function run(el, delay) {
      var target = parseFloat(el.dataset.target);
      var dec = parseInt(el.dataset.decimals || '0', 10);
      var duration = 2200;
      var t0 = null;
      function step(ts) {
        if (t0 === null) t0 = ts;
        var p = Math.min((ts - t0) / duration, 1);
        var eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p); // easeOutExpo
        el.textContent = (target * eased).toFixed(dec);
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = target.toFixed(dec);
      }
      setTimeout(function () { requestAnimationFrame(step); }, delay);
    }

    var observer = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      observer.disconnect();
      strip.classList.add('is-in');
      counters.forEach(function (el, i) { run(el, 300 + i * 140); });
    }, { threshold: 0.3 });
    observer.observe(strip);
  }

  /* ═══ SECCIONES CON ENTRADA ESCALONADA (.flow): pasos, ubicación y llamado final ═══ */
  function initFlow() {
    var sections = $$('.flow');
    if (!sections.length) return;
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') {
      sections.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    sections.forEach(function (el) { el.classList.add('is-armed'); });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.2, rootMargin: '0px 0px -6% 0px' });
    sections.forEach(function (el) { observer.observe(el); });
  }

  /* ═══ OPEN STATUS ═══ */
  function initOpenStatus() {
    var statusEl = $('#open-status');
    if (!statusEl) return;

    var now = new Date();
    var chile = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Santiago', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false
    }).formatToParts(now);
    var part = {};
    chile.forEach(function (item) { part[item.type] = item.value; });
    var dayMap = {Sun:0, Mon:1, Tue:2, Wed:3, Thu:4, Fri:5, Sat:6};
    var day = dayMap[part.weekday];
    var hour = part.hour === '24' ? 0 : parseInt(part.hour, 10);
    var min = parseInt(part.minute, 10);
    var timeNum = hour * 60 + min;

    // Open hours: Sun-Thu 19:00-00:00, Fri-Sat 19:00-01:00
    var isWeekend = day === 5 || day === 6;
    var closeTime = isWeekend ? 25 * 60 : 24 * 60; // 01:00 = 25*60
    var openTime = 19 * 60;

    var isOpen = timeNum >= openTime && timeNum < closeTime;
    // Handle past midnight: Fri night → Sat early AM (day 6), Sat night → Sun early AM (day 0)
    if (!isOpen && day === 6 && timeNum < 60) isOpen = true;
    if (!isOpen && day === 0 && timeNum < 60) isOpen = true;

    statusEl.className = 'hours-card__status ' + (isOpen ? 'open' : 'closed');
    statusEl.textContent = isOpen ? 'Abierto ahora' : 'Cerrado — Abrimos a las 19:00';
  }

  /* ═══ GSAP ANIMATIONS ═══ */
  /* Pista de "desliza": el carrusel de favoritos se mueve 40 px y vuelve, una sola vez, al llegar a la sección.
     (Antes usaba GSAP + ScrollTrigger, ~115 KB solo para esto; ahora es la API nativa de animaciones.) */
  function initGSAP() {
    var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') return;
    var track = document.querySelector('.showcase__track');
    var section = document.querySelector('.section--featured');
    if (!track || !section || !track.animate) return;
    var io = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      track.animate(
        [{ transform: 'translateX(0)' }, { transform: 'translateX(-40px)' }, { transform: 'translateX(0)' }],
        { duration: 3000, delay: 2000, easing: 'ease-in-out' }
      );
    }, { rootMargin: '0px 0px -20% 0px' });
    io.observe(section);
  }

  /* Mientras el hero está a la vista se oculta el botón flotante de WhatsApp (el hero ya tiene "Pedir ahora"). */
  function initHeroFloat() {
    var hero = $('#inicio');
    if (!hero || typeof IntersectionObserver === 'undefined') return;
    new IntersectionObserver(function (entries) {
      document.body.classList.toggle('hero-in-view', entries[0].intersectionRatio > 0.35);
    }, { threshold: [0, 0.35, 0.6, 1] }).observe(hero);
  }

  /* ═══ INIT ═══ */
  function init() {
    safe(initSplash);
    safe(initHamburger);
    safe(initScrollProgress);
    safe(initCursor);
    safe(renderMenu);
    safe(initFavorites);
    safe(initProductDetail);
    safe(initHeroFloat);
    safe(initCategoryNav);
    safe(initReveal);
    safe(initCounters);
    safe(initFlow);
    safe(initOpenStatus);
    safe(initReservations);
    safe(initGallery);
    safe(initEventServices);

    // Cart events
    safe(function () {
      var fabCart = $('#fab-cart');
      if (fabCart) fabCart.addEventListener('click', function () { renderCart(); openSheet($('#cart-sheet')); });
      var cartClose = $('#cart-close');
      if (cartClose) cartClose.addEventListener('click', function () { closeSheet($('#cart-sheet')); });
      var variantClose = $('#variant-close');
      if (variantClose) variantClose.addEventListener('click', function () { closeSheet($('#variant-sheet')); });
      var overlay = $('#overlay');
      if (overlay) overlay.addEventListener('click', function () { closeSheet($('#cart-sheet')); closeSheet($('#variant-sheet')); });
      document.addEventListener('keydown', function (event) {
        var activeSheet = document.querySelector('.bottom-sheet.open');
        if (activeSheet && event.key === 'Tab') {
          var focusables = Array.from(activeSheet.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled])'));
          if (focusables.length) {
            var first = focusables[0];
            var last = focusables[focusables.length - 1];
            if (event.shiftKey && document.activeElement === first) {
              event.preventDefault();
              last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
              event.preventDefault();
              first.focus();
            }
          }
        }
        if (event.key === 'Escape') {
          closeSheet($('#cart-sheet'));
          closeSheet($('#variant-sheet'));
          var hamburger = $('#hamburger');
          if (hamburger && hamburger.classList.contains('open')) hamburger.click();
        }
      });
      var variantConfirm = $('#variant-confirm');
      if (variantConfirm) variantConfirm.addEventListener('click', confirmVariant);
      $$('[data-custom-add]').forEach(function (btn) {
        btn.addEventListener('click', function () { handleAdd(parseInt(btn.dataset.customAdd)); });
      });
      var cartWaBtn = $('#cart-wa-btn');
      if (cartWaBtn) cartWaBtn.addEventListener('click', function (event) {
        if (!validateFulfillment(true)) { event.preventDefault(); return; }
        // El pedido ya salió hacia WhatsApp: se vacía para no enviarlo dos veces por accidente.
        setTimeout(function () {
          cart = [];
          cartNotes = '';
          deliveryAddress = '';
          selectedDeliveryZone = '';
          selectedTable = '';
          orderId = '';
          updateCartUI();
          renderCart();
          closeSheet($('#cart-sheet'));
          showToast('Pedido enviado. Confirma los detalles por WhatsApp.');
        }, 400);
      });
      var searchInput = $('#menu-search');
      if (searchInput) searchInput.addEventListener('input', handleSearch);
    });

    loadCart();
    updateCartUI();

    // GSAP after libs load
    setTimeout(function () { safe(initGSAP); }, 300);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
