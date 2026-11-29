[ 🌐 عربي ](README.ar.md) | [ 🇩🇪 Deutsch ](README.de.md) | [ 🇫🇷 Français ](README.fr.md) | [ 🇳🇱 Nederlands ](README.nl.md) | [ 🇪🇸 Español ](README.sp.md) | [ 🇬🇧 English ](README.md)

# Sistema de Control de Flujo de Materiales en Planta: Plantilla Excel MRP, Calculadora de Explosión de BOM, Control de Inventario Kanban y Planificación de Producción de Soldadura
<img width="1920" height="790" alt="image" src="https://github.com/user-attachments/assets/a63af286-1115-4c2c-aa06-6d7e04aba1e4" />

**Una plantilla Excel sencilla y económica de control de inventario de manufactura, explosión multinivel de lista de materiales (BOM), reposición de supermercado Kanban y programación diaria de producción para PyMEs y talleres de soldadura y fabricación metálica — actualmente en Acceso Anticipado (`$0+` / Paga lo que quieras; precio previsto de la versión completa: `$59` pago único).**

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](https://www.apache.org/licenses/LICENSE-2.0)
![Stage: Acceso Anticipado — Gratis / PWYW ($0+)](https://img.shields.io/badge/Acceso%20Anticipado-Gratis%20%2F%20PWYW%20(%240%2B)%20%7C%20Versi%C3%B3n%20completa%3A%20%2459-10B981)
![Platform: Herramienta Web Gratis + Microsoft Excel (.xlsx)](https://img.shields.io/badge/Plataforma-Web%20Gratis%20%2B%20Excel%20(.xlsx)-217346)
![Compatibility: Excel 2021+ & Microsoft 365](https://img.shields.io/badge/Compatibilidad-Excel%202021%2B%20%26%20M365%20Matrices%20Din%C3%A1micas-2251FF)
![Category: MRP Manufactura PyME & Control WIP](https://img.shields.io/badge/Categor%C3%ADa-MRP%20Manufactura%20PyME%20%26%20Control%20WIP-0A66C2)

**Shop-Floor Material Flow Control System** es una **plantilla Excel MRP lista para usar**, una **hoja de cálculo para el control de inventarios en planta** y una **calculadora gratuita en navegador para planificación de producción**, diseñada específicamente para talleres PyME, talleres de chapa metálica y operaciones de soldadura. Pega tu programación diaria de turnos y deja que el libro calcule automáticamente los **requerimientos exactos de piezas por lista de materiales (BOM)**, las **alertas de reposición de contenedores Kanban**, las **listas de surtido (kitting) para carritos a pie de línea** y la **descarga automática de inventario en proceso (WIP) y merma (scrap)**.

Pensado para dueños de taller, supervisores y planificadores principiantes que buscan **control real, simple y rentable en planta — sin contratar consultores, sin programar fórmulas complejas y sin pagar suscripciones de software ERP/MES llenas de funciones que tu taller nunca usará**.

> ### Acceso Rápido: Prueba el Acceso Anticipado Gratis (`$0+` / Paga lo que quieras) y ayuda a dar forma a la versión completa de `$59`
>
> * **Descarga el libro de Excel sin conexión (`.xlsx`) — Acceso Anticipado Gratis / Paga lo que quieras (`$0+`):** Actualmente en fase inicial de desarrollo y en actualización continua hacia un producto Excel completo y facilísimo de usar para PyMEs (**precio previsto de lanzamiento completo: `$59` pago único**). Pega tus propios códigos de piezas, ejecuta tu planificación diaria sin internet ni macros, y comparte tus comentarios para guiar las próximas mejoras.
>
>   👉 [**Obtener Acceso Anticipado a la Plantilla Excel de MRP en Planta, Explosión de BOM y Planificación (`.xlsx`) — Gratis / PWYW (`$0+`)**](https://theseusworkshop.com/l/qnojv?utm_source=github&utm_medium=GitHub%20README)
>
> * **Prueba el entorno web interactivo gratuito (Demo instantánea en navegador):** Evalúa el flujo de trabajo en segundos con datos de ejemplo precargados de un taller de soldadura, sin descargas ni registros.
>
>   👉 [**Abrir la Herramienta Web Gratuita de MRP en Planta, Explosión de BOM y Kanban**](https://hyvoid.github.io/shop-floor-mrp-kanban-excel-system/)

---

## Deja de apagar incendios en planta: Problemas diarios resueltos automáticamente

Si buscas una **plantilla Excel de inventario de manufactura**, una **calculadora de faltantes de BOM** o una **hoja de seguimiento de producto en proceso (WIP)** que sea sencilla y accesible desde el primer minuto, así es como este libro transforma el caos diario en decisiones claras en 60 segundos:

| Dolor de cabeza diario en planta | Módulo de control integrado en Excel | Cómo lo resuelve automáticamente esta plantilla lista para usar |
| :--- | :--- | :--- |
| **Los soldadores se detienen porque falta un pequeño soporte** | **Explosión multinivel de BOM y calculadora MRP** | Multiplica tus ensambles programados por cada componente hijo en tu **lista de materiales (BOM)** para detectar piezas faltantes *antes* de que inicie el turno. |
| **El sistema dice «En stock», pero nadie encuentra las piezas en el taller** | **Seguimiento de ubicaciones WIP y contenedores Kanban** | Separa el saldo global del almacén en ubicaciones físicas reales: buffers previos, **supermercado Kanban**, carritos cargados y estaciones activas de soldadura. |
| **Las cortadoras láser y dobladoras sufren interrupciones por urgencias** | **Alertas automáticas de faltantes y prioridad de reposición** | Compara la demanda del turno frente al saldo del supermercado y el stock de seguridad, priorizando automáticamente (`Critical`, `Warning`, `Normal`) para corte láser, doblado y mecanizado CNC. |
| **Los surtidores llevan kits incompletos a las estaciones de trabajo** | **Checklist de kitting a pie de línea y control de despacho de carritos** | Agrupa las piezas por estación, cantidad estándar por empaque (SPQ/SNP) y capacidad del carrito — marcando claramente cada carga como `Ready`, `Partly Kitted` o `Blocked` antes de salir. |
| **La merma (scrap) no registrada corrompe silenciosamente el inventario** | **Registro de producción real vs. planificada y descuento de merma** | Descuenta automáticamente al final del turno tanto los ensambles buenos como el scrap reportado del inventario del supermercado, manteniendo el Excel alineado con los contenedores físicos. |
| **Horas perdidas reparando fórmulas rotas entre pestañas** | **Dashboard de control de producción y cuellos de botella en una pantalla** | Actualiza automáticamente el cumplimiento del turno, los principales faltantes, riesgos de rotura Kanban y disponibilidad de carritos sin refrescos manuales. |

### Vista previa de la hoja de cálculo antes de descargar

¿Quieres explorar el diseño, las pestañas y la estructura en vivo antes de descargar el archivo `.xlsx`?

👉 [**Ver vista previa en vivo en Google Sheets**](https://docs.google.com/spreadsheets/d/1N-N2VQVZUTa1m0OsQ1CC3GZeBjZcTMWj/edit?usp=sharing&ouid=108770714531989318327&rtpof=true&sd=true)

> **Nota de compatibilidad:** Google Sheets puede mostrar ocasionalmente advertencias `#NAME?` debido a diferencias con las funciones nativas de matrices dinámicas de Microsoft 365 / Excel 2021+. Son avisos exclusivos de la vista previa y no ocurren en Microsoft Excel. Descarga el archivo `.xlsx` y ábrelo en **Microsoft Excel de escritorio** para disfrutar de toda la automatización.

---

## Inicio Rápido en 1 Minuto: Ejecuta una planificación profesional sin ser ingeniero industrial

No necesitas un título de ingeniería industrial ni nivel avanzado de Excel para gestionar una Planificación de Requerimientos de Materiales (MRP) ordenada. Sigue este flujo de 4 pasos primero en la demo web gratuita y luego pega los datos de tu propio taller en el libro de Excel.

### Paso 1: Configura tus reglas básicas de turno, stock de seguridad y Kanban

Abre la hoja central de configuración (`01_SYS`) e ingresa los datos básicos de tu taller: horas por turno, turnos por día, porcentaje de stock de seguridad, umbral de reposición Kanban y tolerancia de merma. Todos los **cálculos de faltantes MRP** y **alertas de prioridad** se ajustan solos.

### Paso 2: Pega tu catálogo de piezas, estaciones y lista de materiales (BOM)

Pega tu listado de componentes (códigos de pieza, proceso de origen como Láser, Doblado o Mecanizado CNC, cantidad estándar por empaque y ubicación Kanban) junto con tus **recetas BOM de ensambles soldados**. Configurado de fábrica para manejar ~500 piezas individuales y ~50 ensambles padre.

### Paso 3: Ingresa el programa del turno de hoy para obtener faltantes y listas de surtido al instante

Selecciona fecha de producción, turno, estación de soldadura, ensamble objetivo y cantidad planificada. El motor integrado explota al instante el programa en demanda exacta por pieza, la netea contra el **stock disponible en el supermercado Kanban**, marca cuellos de botella y genera el **checklist priorizado de kitting por carrito**.

### Paso 4: Registra la producción real y la merma para actualizar el inventario de mañana

Al terminar el turno, anota los ensambles buenos completados y las unidades rechazadas (scrap). El libro descuenta automáticamente los materiales consumidos y deja listo tu saldo inicial para el siguiente turno.

---

## Diseñado para el valor PyME: Control simple en Excel sin pagar software inflado

Construir desde cero una **explosión multinivel de BOM**, un **neteo de inventario comprometido**, **validaciones de capacidad de carritos** y **backflush de merma** lleva semanas de modelado — y contratar un ERP empresarial obliga a los talleres pequeños a pagar miles de dólares al año por módulos complejos que nadie usa.

Con este libro **obtienes exactamente el control de planta que necesitas dentro de un archivo Excel familiar — sin escribir una sola fórmula ni pagar suscripciones recurrentes**:

1. **Cero arrastre de fórmulas — Solo pega y decide:** Olvídate de arrastrar fórmulas `BUSCARV` por cientos de filas rezando para que nada se rompa. Pega tus códigos, tu BOM y tu programa de turno en las tablas de entrada y todo el tablero se recalcula solo.
2. **Llega a la reunión de la mañana con claridad ejecutiva:** Incluso si es tu primera vez planificando producción, podrás identificar los cuellos de botella exactos del día en **menos de 60 segundos**, dando instrucciones precisas a soldadores, surtidores y operadores de procesos previos en lugar de suposiciones.
3. **100 % sin conexión, sin macros y amigable con TI:** Desarrollado exclusivamente con **matrices dinámicas nativas de Excel 2021+ / Microsoft 365** y **cero macros VBA**. Tus listas de materiales, códigos y volúmenes permanecen completamente privados en tu computadora local, sin alertas de seguridad ni bloqueo en la nube.
4. **¿Por qué este Acceso Anticipado es Gratis / Paga lo que quieras (`$0+`)? (Versión completa prevista: `$59`)**
   Este libro se encuentra actualmente en su **etapa inicial de desarrollo** en [**Theseus Workshop**](https://theseusworkshop.com?utm_source=github&utm_medium=GitHub%20README), y lo estamos **actualizando y perfeccionando continuamente** hacia un producto Excel completo y facilísimo de usar (precio previsto de la versión completa: **`$59` pago único** — pensado como una alternativa económica y de alto valor para que las PyMEs nunca paguen de más por software ERP complejo).
   Abrimos el Acceso Anticipado en modalidad **Gratis / Paga lo que quieras (`$0+`)** porque queremos que jefes de taller y planificadores reales lo **prueben desde temprano, obtengan valor inmediato sin riesgo y nos digan qué mejorar a continuación**. Descárgalo hoy por `$0` — o aporta lo que consideres justo para apoyar el desarrollo continuo — y comparte tus sugerencias de flujo de trabajo.

👉 [**Descargar Acceso Anticipado del Libro Excel de MRP en Planta y Planificación (`.xlsx`) — Gratis / Paga lo que quieras (`$0+`, versión completa prevista: `$59`)**](https://theseusworkshop.com/l/qnojv?utm_source=github&utm_medium=GitHub%20README)

*(¿Prefieres probarlo primero en línea? [**Abre aquí el entorno web interactivo gratuito**](https://hyvoid.github.io/shop-floor-mrp-kanban-excel-system/))*

---

## Lógica de Negocio en Lenguaje Claro: 5 Fugas Ocultas de Rentabilidad que este Libro Elimina

La mayoría de los talleres pequeños y medianos no pierden margen por falta de pedidos, sino por **cinco puntos ciegos silenciosos** entre la fabricación previa y el ensamble final. Aquí tienes la lógica operativa real detrás de lo que esta plantilla protege:

### 1. La trampa del «Kit completo al 95 %» (Por qué un soporte de `$2` detiene un pedido de `$5,000`)

* **La realidad:** El ensamble es todo o nada. Si un bastidor soldado requiere 15 piezas y hay 14 en la cabina, tu capacidad real de fabricarlo es **0 %, no 93 %**. Programar turnos mirando solo el producto terminado casi garantiza descubrir una pieza faltante cuando el soldador ya está asignado al trabajo.
* **Cómo lo resuelve el libro (Explosión de demanda guiada por BOM):** Ingresa la cantidad planificada del ensamble y el motor la descompone automáticamente en cada componente requerido, alertando los faltantes *antes* de asignar mano de obra.

### 2. La ilusión del «En stock en papel» (Comprometer las mismas piezas en dos turnos)

* **La realidad:** Una hoja de inventario básica solo muestra el total dentro del edificio. Si tienes `100 placas base` en estantería, el Turno Mañana necesita `60` y el Turno Tarde necesita `60`, una planilla simple te dirá que ambos tienen suficiente (`60 <= 100`) — hasta que el turno de la tarde se quede sin material a mitad de jornada.
* **Cómo lo resuelve el libro (Neteo de inventario comprometido):** El modelo resta del saldo físico todo el material ya asignado a turnos previos o cargado en carritos activos, mostrando tu **inventario neto disponible real** para no duplicar promesas.

### 3. Tratar las máquinas previas como un cajero instantáneo (Pérdida de capacidad por cambios urgentes)

* **La realidad:** Las cortadoras láser, punzonadoras CNC y prensas dobladoras requieren tiempo de preparación, cambio de herramental y anidado de chapa. Cuando un supervisor descubre un contenedor vacío a mitad de turno y pide una corrida urgente de 10 soportes, desmontar un montaje activo puede destruir entre un **15 % y 30 % de la capacidad diaria de máquina**.
* **Cómo lo resuelve el libro (Señales Pull Kanban por umbral):** La plantilla compara la demanda próxima frente a tu stock de seguridad y clasifica la urgencia (`Critical`, `Warning`, `Normal`) agrupada por máquina previa — entregando listas limpias de lotes horas antes de que el contenedor llegue a cero.

### 4. Convertir las cabinas de soldadura en pasillos congestionados (Costos ocultos de búsqueda)

* **La realidad:** Empujar kits incompletos a la línea solo para «mover material» convierte las estaciones de mayor valor en áreas de almacenamiento desordenadas. Soldadores calificados terminan perdiendo **30 a 45 minutos por turno** buscando piezas faltantes o moviendo marcos a medio armar.
* **Cómo lo resuelve el libro (Compuerta de completitud y capacidad de carrito):** Las listas de picking se vinculan a carritos físicos y límites de contenedores. Un carrito aparece como `Blocked` o `Partly Kitted` hasta que todas las piezas estén completas en sus empaques estándar.

### 5. La merma sin registrar que crea «inventario fantasma»

* **La realidad:** Todo taller genera rechazos ocasionales o merma de arranque. Cuando un operador desecha 4 soportes y toma 4 reemplazos del rack Kanban sin anotarlo, tu inventario en libros se desfasó en 4 unidades. En pocas semanas, tu Excel afirma que hay stock mientras el contenedor físico está vacío.
* **Cómo lo resuelve el libro (Descuento automático de merma por turno):** Al registrar tanto ensambles buenos como scrap al final del turno, el archivo descuenta el consumo teórico BOM *más* el scrap del stock en vivo — manteniendo los números digitales pegados a la realidad física.

---

## Comparativa: Hojas Manuales vs. ERPs Inflados vs. Este Sistema MRP en Excel para PyMEs

| Área operativa | Hojas de cálculo manuales | Suscripciones ERP / MES pesadas | Este sistema Excel MRP PyME (Acceso Anticipado) |
| :--- | :--- | :--- | :--- |
| **Configuración y mantenimiento** | **Horas reparando `BUSCARV`:** Agregar filas rompe referencias y exige arrastrar fórmulas todo el tiempo. | **Meses de implementación:** Requiere consultores, capacitación rígida y pantallas complejas que el equipo rechaza. | **Pegar y usar sin mantenimiento:** Matrices dinámicas nativas de Microsoft 365 / Excel 2021+ que se expanden solas. |
| **Detección de faltantes** | **Paros a mitad de turno:** Las piezas faltantes se descubren cuando el soldador ya está armando el utillaje. | **Menús sobrecargados:** Escondido entre múltiples módulos pagos y pantallas web lentas. | **Explosión BOM antes del turno:** El programa se descompone en demanda por pieza antes de liberar trabajo a planta. |
| **Visibilidad de WIP** | **Ceguera de una sola columna:** El stock figura como un total mientras el personal busca por pasillos. | **Exige escáneres y extras:** Hardware adicional y licencias por usuario solo para rastrear contenedores. | **Rastreo físico multietapa:** Separa claramente el stock en **supermercados Kanban**, **carritos** y **estaciones**. |
| **Prioridad de fabricación previa** | **Urgencias verbales:** Láser, doblado y CNC sufren interrupciones constantes por notas de último minuto. | **Reglas rígidas:** Difícil de adaptar en talleres pequeños con cambios diarios rápidos. | **Reposición Pull automatizada:** Prioriza listas (`Normal`, `Warning`, `Critical`) agrupadas por centro de trabajo previo. |
| **Merma y exactitud de stock** | **Inventario fantasma:** El scrap sin registrar descuadra el saldo en cuestión de días. | **Alta carga administrativa:** Capturas lentas de muchos pasos desmotivan el registro en planta. | **Backflush en 60 segundos:** Los registros de producción buena y merma actualizan el saldo neto al instante. |
| **Costo, valor y privacidad** | **Alto costo oculto de tiempo:** 10+ horas/semana arreglando hojas y riesgo de retrasos de entrega. | **Suscripciones costosas e infladas:** Miles de dólares al año por funciones que una PyME nunca usa. | **Relación valor-precio imbatible:** **Gratis / PWYW (`$0+`) en Acceso Anticipado** (versión completa prevista **`$59` pago único**) — 100 % offline, sin suscripciones. |

---

## ¿Para quién está construida esta plantilla?

### Flujos prácticos según tu rol

* **Dueños de talleres pequeños, gerentes de planta y planificadores principiantes:** Sustituye pizarras, notas adhesivas e intuición por una **plantilla Excel de inventario y producción** sencilla y económica que te dice exactamente qué fabricar y surtir hoy.
* **Planificadores de producción, programadores y despachadores:** Usa una **plantilla de programación diaria por turnos** para balancear metas entre celdas robóticas y cabinas manuales MIG/TIG verificando el 100 % de disponibilidad de piezas antes de liberar órdenes.
* **Planificadores de materiales, controladores de inventario y compradores:** Ejecuta una **plantilla MRP ligera y calculadora de explosión BOM** para convertir planes de ensamble en demanda exacta por componente y prioridades de reposición en segundos.
* **Supervisores de almacén, ingenieros Lean y equipos de logística interna (Milk-Run):** Estandariza **ubicaciones Kanban**, empaques estándar (SNP) y **checklists de kitting por carrito** para entregar kits completos al punto de uso.
* **Jefes de soldadura y supervisores de turno:** Verifica la disponibilidad de estaciones en 60 segundos en el cambio de turno y registra la salida real más la merma sin tocar una sola fórmula.
* **Analistas de operaciones e ingenieros industriales:** Implementa un **libro de matrices dinámicas de Microsoft 365 sin macros (`no VBA`)**, transparente y local, que conecta los reportes semanales de ERP con la ejecución diaria en piso.

### Entornos de manufactura ideales

Diseñado a medida para **manufactura discreta de alta mezcla y bajo volumen (HMLV)** y talleres PyME de fabricación por lotes:

* **Talleres de soldadura y fabricación metálica** (celdas MIG, TIG, soldadura por puntos y robótica)
* **Talleres de chapa metálica** (corte láser, punzonado, doblado en prensa CNC)
* **Plantas de subensambles para maquinaria pesada, agrícola y de construcción**
* **Proveedores automotrices Tier-2 / Tier-3** de estampado, bastidores y soportes estructurales
* **Fabricantes de gabinetes industriales, racks, remolques y estructuras metálicas**

### Límites intencionales del alcance

Para mantenerse rápido, simple, económico y utilizable desde el primer día sin sobrecarga de software, este libro tiene un enfoque deliberado:

* **Qué es:** Un libro táctico de ejecución en planta listo para usar que conecta programas de turno, explosión BOM, saldos Kanban, kitting en carritos y descuento de merma dentro de Microsoft Excel.
* **Qué no es:** No es una contabilidad general, ni un ERP corporativo completo (como SAP o NetSuite), ni un controlador PLC/AGV de robots, ni una plataforma SCADA de sensores en tiempo real.

---

## Acerca de Theseus Workshop y nuestras herramientas económicas de decisión para PyMEs

La mayoría de las pequeñas y medianas empresas terminan pagando demasiado por software complicado lleno de funciones que nunca usan, o pierden horas peleando con hojas de cálculo rotas.

[**Theseus Workshop**](https://theseusworkshop.com?utm_source=github&utm_medium=GitHub%20README) crea herramientas de decisión en Excel ligeras y accesibles bajo una regla práctica: **«Utilidad pura. Cero relleno.»** Cada libro está diseñado bajo un único estándar:

> *«Conectar exactamente los números operativos que importan para que cualquier dueño de PyME o profesional pueda pegar sus datos y tomar una decisión segura de programación, costos, precios o personal en menos de 60 segundos — sin pagar por software empresarial inflado.»*

### ¿Listo para obtener el Acceso Anticipado o explorar más herramientas PyME?

* 🎁 [**Descargar Acceso Anticipado de esta Plantilla Excel de MRP en Planta y Kanban (`.xlsx`) — Gratis / Paga lo que quieras (`$0+`, versión completa prevista: `$59`)**](https://theseusworkshop.com/l/qnojv?utm_source=github&utm_medium=GitHub%20README)
* 🖥️ [**Probar primero el entorno web interactivo gratuito**](https://hyvoid.github.io/shop-floor-mrp-kanban-excel-system/)
* 💬 [**Enviar comentarios de prueba temprana e ideas para guiar próximas actualizaciones**](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/ideas)
* 🧰 [**Visitar la tienda completa de Theseus Workshop (theseusworkshop.com) — Herramientas Excel simples y económicas para manufactura, costos, operaciones y finanzas**](https://theseusworkshop.com?utm_source=github&utm_medium=GitHub%20README)

---

## Detalles Técnicos

<details>
<summary>Para revisores técnicos, profesionales de Excel y colaboradores de manufactura</summary>

<details>
<summary><strong>Arquitectura del libro</strong></summary>

El libro propone cuatro módulos funcionales y diez hojas de cálculo. Cada hoja cumple una responsabilidad específica separando configuración, datos maestros, planificación, motor de cálculo, ejecución logística, retroalimentación y monitoreo.

| Módulo | Hoja de cálculo | Responsabilidad |
|---|---|---|
| Sistema y Datos Maestros | `01_SYS` | Parámetros operativos centrales, umbrales, diccionarios de validación y ajustes compartidos |
| Sistema y Datos Maestros | `02_MST_Part` | Maestro de piezas individuales, origen de fabricación, ubicación en supermercado, empaque y parámetros de stock |
| Sistema y Datos Maestros | `03_MST_BOM` | Relación entre ensambles soldados y componentes, con consumo estándar |
| Sistema y Datos Maestros | `04_MST_Station` | Definición de estaciones robóticas/manuales y asignación de carritos |
| Planificación y Motor | `05_PLN_Shift` | Programa de producción por turno |
| Planificación y Motor | `06_ENG_Demand` | Explosión de BOM y demanda de material a nivel componente |
| Ejecución y Logística | `07_INV_Super` | Inventario en supermercado, consumo, faltantes y reposición |
| Ejecución y Logística | `08_LOG_Trolley` | Carga de carritos, despacho, entrega y verificación de completitud de kit |
| Retroalimentación y Control | `09_ACT_Report` | Producción real, merma (scrap) y reportes de turno |
| Retroalimentación y Control | `10_DSH_Board` | Cumplimiento de producción, disponibilidad de estaciones, exposición a faltantes y monitoreo logístico |

<details>
<summary><strong>Flujo de datos de extremo a extremo</strong></summary>

```text
01_SYS: Parámetros y Umbrales
                  |
                  v
02_MST_Part ---- 03_MST_BOM ---- 04_MST_Station
                  |
                  v
           05_PLN_Shift
                  |
                  v
           06_ENG_Demand
             /          \
            v            v
     07_INV_Super   08_LOG_Trolley
            |            |
            v            v
  Procesos Previos  Estaciones de Soldadura
                         |
                         v
                  09_ACT_Report
                         |
                         v
              Recálculo de Inventario
                         |
                         v
                  10_DSH_Board
```

El diagrama representa el flujo de control previsto. La conciliación real de inventario depende de las fórmulas implementadas, los registros mantenidos por los operadores y la validación de los datos origen.

</details>

</details>

<details>
<summary><strong>Principios clave de diseño</strong></summary>

<details>
<summary><strong>1. Separar entradas, cálculos y salidas</strong></summary>

Los datos maestros y registros operativos se mantienen en hojas designadas. Las hojas de cálculo derivan requerimientos y estados de control. El tablero presenta la vista operativa consolidada.

Esta separación facilita detectar si un problema se origina en datos maestros, en una fórmula o en la ejecución física en planta.

</details>

<details>
<summary><strong>2. Usar Tablas de Excel para registros en crecimiento</strong></summary>

Las listas transaccionales deben usar Tablas de Excel (`ListObject`) con nombres estables como `tbl_Part`, `tbl_BOM`, `tbl_ShiftPlan`, `tbl_Inventory` y `tbl_ProductionReport`.

Las referencias estructuradas son preferibles para agregaciones porque se expanden automáticamente con la tabla.

</details>

<details>
<summary><strong>3. Usar matrices dinámicas para listas generadas</strong></summary>

Funciones de Microsoft 365 como `FILTER`, `UNIQUE`, `SORT` y `XLOOKUP` generan y transforman listas sin necesidad de copiar fórmulas manualmente en cada fila.

Las fórmulas de matriz dinámica deben ubicarse en áreas con rango de desbordamiento (spill) despejado.

</details>

<details>
<summary><strong>4. Centralizar parámetros operativos</strong></summary>

Los umbrales, márgenes de seguridad y reglas de negocio se mantienen en la capa de configuración (`01_SYS!D4:D13`) en lugar de duplicarse como constantes ocultas en fórmulas dispersas.

</details>

<details>
<summary><strong>5. Preferir excepciones explícitas sobre supuestos silenciosos</strong></summary>

Códigos no registrados, relaciones BOM inválidas, ubicaciones incompletas y faltantes de material deben producir estados visibles de error o alerta, diferenciando siempre un cero real de un valor no calculable.

</details>

</details>

<details>
<summary><strong>Módulo 1 — Sistema y Datos Maestros</strong></summary>

<details>
<summary><strong>Hoja `01_SYS` — Parámetros y Umbrales</strong></summary>

| Celda | Parámetro | Valor por defecto | Propósito operativo |
|---|---|---:|---|
| `D4` | `CFG_CURR_SYM` | `¥` | Símbolo de moneda para visualización |
| `D5` | `CFG_QTY_UNIT` | `PCS` | Unidad base de cantidad |
| `D6` | `CFG_SHIFTS_PER_DAY` | `2` | Turnos programados por día |
| `D7` | `CFG_SHIFT_HOURS` | `8.0` | Horas estándar por turno |
| `D8` | `CFG_SAFE_BUFFER_PCT` | `0.15` | Margen general de stock de seguridad |
| `D9` | `CFG_REPL_EMERG_DAYS` | `0.50` | Umbral de reposición de emergencia |
| `D10` | `CFG_KIT_FULL_PCT` | `1.00` | Umbral de kit completo |
| `D11` | `CFG_KIT_WARN_PCT` | `0.80` | Umbral de advertencia parcial |
| `D12` | `CFG_TROLLEY_MAX_SNP` | `12` | Máximo de cajas estándar por carrito |
| `D13` | `CFG_SCRAP_TOLERANCE` | `0.02` | Tolerancia de tasa de merma |

Los valores son referencias iniciales de especificación y deben validarse según tiempos de reposición, empaques y prácticas reales de cada taller.

**Fórmula de matriz dinámica ilustrativa (sintaxis estándar en inglés de Excel)**

```excel
=C4:C13 & " : " & D4:D13 & " (" & E4:E13 & ")"
```

</details>

<details>
<summary><strong>Hoja `02_MST_Part` — Maestro de Piezas Individuales</strong></summary>

| Campo | Propósito |
|---|---|
| Part ID | Identificador único de pieza |
| Part Name | Descripción legible |
| Manufacturing Source | Laser, Bending o Machining |
| Specification / Material | Especificación física / material |
| Unit | Unidad estándar |
| Default Supermarket Location | Ubicación física de almacenamiento |
| Standard Number of Package (SNP) | Cantidad estándar por empaque |
| Average Daily Consumption | Consumo promedio diario base |
| Safety Stock | Stock de seguridad redondeado a múltiplos de empaque |
| Maximum Stock | Techo de inventario de referencia |
| Activation Status | Indicador de completitud de datos maestros |

**Cálculo de stock de seguridad y stock máximo**

```excel
=IF(A4:A503="","",
   CEILING.MATH(
      H4:H503*(1+'01_SYS'!$D$8),
      G4:G503
   )
)
```

```excel
=IF(A4:A503="","",I4:I503*2)
```

**Validación de activación (referencia — adaptar por fila o con `MAP` para evaluación por matriz):**

```excel
=IF(A4:A503="","",
   IF(
      OR(ISBLANK(F4:F503),ISBLANK(G4:G503),G4:G503<=0),
      "⚠️ Incomplete Master Data",
      "✅ ACTIVE"
   )
)
```

</details>

<details>
<summary><strong>Hoja `03_MST_BOM` — Lista de Materiales de Ensambles Soldados</strong></summary>

| Campo | Propósito |
|---|---|
| Assembly ID | Identificador del ensamble soldado |
| Assembly Name | Descripción del ensamble |
| Part ID | Código del componente |
| Part Name | Obtenido del maestro de piezas |
| Manufacturing Source | Obtenido del maestro de piezas |
| Default Storage Location | Obtenido del maestro de piezas |
| Quantity per Assembly | Consumo estándar de la pieza por ensamble |
| Relationship Validation | Verifica registro de pieza y cantidad positiva |

**Búsqueda de nombre, origen y validación BOM**

```excel
=IF(C4:C1500="","",
   XLOOKUP(
      C4:C1500,
      '02_MST_Part'!A4:A503,
      '02_MST_Part'!B4:B503,
      "❌ Unknown Part ID"
   )
)
```

```excel
=IF(C4:C1500="","",
   XLOOKUP(
      C4:C1500,
      '02_MST_Part'!A4:A503,
      '02_MST_Part'!C4:C503,
      "❌ Missing Manufacturing Source"
   )
)
```

```excel
=IF(A4:A1500="","",
   IF(
      ISNUMBER(MATCH(C4:C1500,'02_MST_Part'!A4:A503,0)),
      IF(G4:G1500>0,"✅ Valid BOM","❌ Quantity Must Be Positive"),
      "❌ Part Not Registered"
   )
)
```

</details>

<details>
<summary><strong>Hoja `04_MST_Station` — Configuración de Estaciones y Carritos</strong></summary>

Mapea las estaciones de soldadura (robóticas o manuales) con sus carritos de transporte asignados y capacidad en cajas estándar.

```excel
=IF(D4:D20="","",
   XLOOKUP(
      D4:D20,
      '08_LOG_Trolley'!$D$4:$D$100,
      '08_LOG_Trolley'!$H$4:$H$100,
      "🟢 Available",
      0,
      -1
   )
)
```

</details>

</details>

<details>
<summary><strong>Módulo 2 — Planificación y Motor de Demanda</strong></summary>

<details>
<summary><strong>Hoja `05_PLN_Shift` — Programa de Producción por Turno</strong></summary>

Punto de entrada operativo donde se registran fecha, turno, estación, ensamble, cantidad planificada y estado (`Planned`, `Released`, `Completed`), junto con una clave compuesta única para detectar duplicados.

```excel
=IF(D4:D100="","",
   XLOOKUP(
      D4:D100,
      AssemblyMaster[Assembly ID],
      AssemblyMaster[Assembly Name],
      "❌ Unknown Assembly"
   )
)
```

</details>

<details>
<summary><strong>Hoja `06_ENG_Demand` — Motor de Demanda de Materiales</strong></summary>

Traduce los planes a nivel ensamble en demanda exacta por componente individual. Para una cantidad planificada de ensamble $Q_a$ y un consumo estándar $B_{a,p}$, la demanda bruta de la pieza $p$ es:

$$
D_p = \sum_a Q_a B_{a,p}
$$

```excel
=PlannedAssemblyQty*QtyPerAssembly
```

**La demanda bruta no equivale a la reposición neta:** la reposición neta debe considerar además el saldo físico, reservas de otros turnos, entradas confirmadas y ajustes autorizados.

</details>

</details>

<details>
<summary><strong>Módulo 3 — Inventario de Supermercado y Ejecución Logística</strong></summary>

<details>
<summary><strong>Hoja `07_INV_Super` — Monitoreo de Inventario en Supermercado</strong></summary>

Consolida saldos iniciales, recepciones, consumo acumulado, inventario físico, reservas/entradas, disponible neto, demanda, faltantes y cantidad sugerida de reposición.

**Inventario físico disponible (On-hand)**

$$
\text{On-hand} = \text{Opening Stock} + \text{Receipts} + \text{Adjustments} - \text{Consumption}
$$

**Inventario neto disponible**

$$
\text{Net Available} = \text{On-hand} - \text{Reservations} + \text{Eligible Confirmed Inbound}
$$

**Cálculo de faltante**

Para una demanda $R$ y una cantidad disponible $A$:

$$
\text{Shortage} = \max(0, R - A)
$$

**Cantidad sugerida de reposición**

```excel
=LET(
   safeStock,
      XLOOKUP(
         A4,
         '02_MST_Part'!$A$4:$A$503,
         '02_MST_Part'!$I$4:$I$503,
         0
      ),
   snp,
      XLOOKUP(
         A4,
         '02_MST_Part'!$A$4:$A$503,
         '02_MST_Part'!$G$4:$G$503,
         1
      ),
   rawNeed,
      MAX(0,(J4+safeStock)-(I4+E4)),
   IF(rawNeed>0,CEILING.MATH(rawNeed,snp),0)
)
```

Verifica antes de implementar si la columna E ya está incluida en la columna I para evitar descontar dos veces las recepciones.

</details>

<details>
<summary><strong>Hoja `08_LOG_Trolley` — Carga de Carritos y Tareas de Entrega</strong></summary>

Convierte requerimientos en tareas accionables de logística interna (`Task ID`, turno, estación, carrito, pieza, cantidad, estado del kit `Ready`/`Partly`/`Blocked`, estado de entrega y alerta de sobrecarga).

```excel
=LET(
   availStock,
      XLOOKUP(
         E4,
         '07_INV_Super'!$A$4:$A$503,
         '07_INV_Super'!$I$4:$I$503,
         0
      ),
   kitRatio,IF(F4>0,availStock/F4,1),
   fullPct,'01_SYS'!$D$10,
   warnPct,'01_SYS'!$D$11,
   IF(
      kitRatio>=fullPct,
      "Ready",
      IF(kitRatio>=warnPct,"Partly","Blocked")
   )
)
```

```excel
=LET(
   snp,
      XLOOKUP(
         E4,
         '02_MST_Part'!$A$4:$A$503,
         '02_MST_Part'!$G$4:$G$503,
         1
      ),
   boxes,CEILING.MATH(F4/snp),
   maxBoxes,'01_SYS'!$D$12,
   IF(
      boxes>maxBoxes,
      "Overload Warning",
      "Within Capacity"
   )
)
```

En producción real, tanto la disponibilidad del kit como la capacidad del carrito deben evaluarse sobre el *conjunto completo* de piezas requeridas por la estación y la carga combinada del carrito.

</details>

</details>

<details>
<summary><strong>Módulo 4 — Retroalimentación de Producción y Monitoreo</strong></summary>

<details>
<summary><strong>Hoja `09_ACT_Report` — Reporte de Producción Real y Consumo</strong></summary>

Registra unidades buenas ($Q_g$), merma ($Q_s$), notas de paro, variación contra plan y alarmas de merma por encima de la tolerancia configurada (`2%` por defecto).

```excel
=IF(A4:A2000="","",
   LET(
      totalUnits,F4:F2000+G4:G2000,
      scrapRate,IF(totalUnits>0,G4:G2000/totalUnits,0),
      tolRate,'01_SYS'!$D$13,
      IF(
         totalUnits=0,
         "No Output",
         IF(scrapRate>tolRate,"Scrap Above Tolerance","Within Tolerance")
      )
   )
)
```

Bajo la regla de consumo completo para unidades buenas y rechazadas, el consumo teórico del componente $p$ es:

$$
C_p = (Q_g + Q_s) \times B_p
$$

Cada reporte validado debe descontarse del inventario como máximo una vez, evitando duplicados mediante identificadores únicos de reporte.

</details>

<details>
<summary><strong>Hoja `10_DSH_Board` — Tablero de Operaciones en Planta</strong></summary>

Consolida cumplimiento de producción, tasa de kits completos, número de estaciones bloqueadas, piezas con faltante, reposición agregada por origen (Láser, Doblado, Mecanizado) y ranking dinámico de faltantes críticos con `FILTER`, `SORT`, `HSTACK` y `CHOOSEROWS`.

```excel
=LET(
   targetDate,$B$2,
   targetShift,$D$2,
   totPlan,
      SUMIFS(
         '05_PLN_Shift'!$E$4:$E$100,
         '05_PLN_Shift'!$A$4:$A$100,targetDate,
         '05_PLN_Shift'!$B$4:$B$100,targetShift
      ),
   totAct,
      SUMIFS(
         '09_ACT_Report'!$F$4:$F$2000,
         '09_ACT_Report'!$B$4:$B$2000,targetDate,
         '09_ACT_Report'!$C$4:$C$2000,targetShift
      ),
   IF(totPlan=0,"No Production Plan",TEXT(totAct/totPlan,"0.0%"))
)
```

</details>

</details>

<details>
<summary><strong>Referencia de Fórmulas, Validaciones y Tres Trampas Comunes</strong></summary>

**Verificaciones de integridad antes del despliegue:**
1. Cada ensamble planificado tiene un BOM válido.
2. Cada componente del BOM existe en el maestro de piezas con origen y ubicación.
3. Cada requerimiento es trazable a su plan de turno y línea BOM.
4. La disponibilidad usa una política uniforme para stock físico, reservas, entradas y ajustes.
5. Cada reporte de producción aplica consumo como máximo una vez.
6. Un carrito con asignación activa no se considera disponible hasta confirmar retorno.
7. Una entrega no se marca completa solo por haber sido despachada.
8. El dashboard usa filtros consistentes de fecha, turno y estación.
9. Los cambios en `01_SYS` se propagan a todos los cálculos dependientes.
10. Los valores faltantes o inválidos se distinguen siempre de un cero real.

**Tres trampas que atrapan incluso a planificadores experimentados:**
1. **Un saldo positivo no demuestra disponibilidad de producción:** El inventario agregado ignora reservas y demandas competidoras. Libera el plan solo tras evaluar disponibilidad neta y kit completo.
2. **Una línea lista no equivale a un kit completo:** Una sola pieza crítica faltante detiene la estación. Evalúa todas las piezas del kit y la capacidad combinada del carrito antes de despachar.
3. **Un reporte cargado puede crear falsa confianza de stock:** Reportes duplicados o mal emparejados distorsionan el inventario. Valida IDs únicos y políticas claras de merma antes de descontar stock.

</details>

<details>
<summary><strong>Ejemplo Práctico, Ciclo Diario y Solución de Problemas</strong></summary>

**Escenario de ejemplo:** Un turno programa 20 ensambles soldados. Cada ensamble requiere 4 unidades de `P-1001` y 2 unidades de `P-1002`.

| Dato | Pieza P-1001 | Pieza P-1002 |
|---|---:|---:|
| Cantidad planificada de ensambles | 20 | 20 |
| Consumo BOM por ensamble | 4 | 2 |
| Requerimiento bruto | 80 | 40 |
| Stock neto disponible elegible | 70 | 50 |
| Faltante inicial | 10 | 0 |

Con un empaque estándar (`SNP`) de 10 unidades para `P-1001`, el faltante inmediato equivale a 1 paquete estándar (considerando adicionalmente el stock de seguridad y la demanda de otras estaciones). Si luego se reportan 18 ensambles buenos y 1 ensamble de scrap, el consumo teórico total asumiendo consumo completo en ambos casos será de $19 \times 4 = 76$ unidades de `P-1001` y $19 \times 2 = 38$ unidades de `P-1002`.

**Ciclo operativo diario en 5 pasos:**
1. **Antes del turno:** Cargar el plan de producción, validar datos maestros y liberar tareas válidas.
2. **Antes de iniciar producción:** Revisar demanda, detectar faltantes y comunicar reposición a Láser, Doblado y Mecanizado.
3. **Antes del despacho:** Surtir desde el supermercado, verificar kit completo y capacidad del carrito, y confirmar salida/entrega.
4. **Durante el turno:** Registrar unidades buenas, merma y paros; validar reportes antes de aplicar consumo.
5. **Al cierre del turno:** Revisar cumplimiento, faltantes y entregas; ajustar diferencias físicas con movimientos documentados.

**Compatibilidad y solución rápida:**
- Compatible con **Microsoft 365** o **Excel 2021 y superior** (escala de diseño recomendada: ~500 piezas / ~50 ensambles de entrada, ampliable hasta 2,000 piezas / 500 ensambles).
- **Error `#SPILL!`:** Alguna celda debajo bloquea la expansión de una matriz dinámica. Borra el contenido que obstruye; nunca elimines la fórmula principal.
- **Cambio de parámetros:** Modifica los valores únicamente en `01_SYS`, nunca dentro de fórmulas individuales.

</details>

</details>

---

## Más Herramientas Económicas de Decisión para PyMEs de Theseus Workshop

Si este libro en Acceso Anticipado te ahorró tiempo en planta, explora nuestra biblioteca completa de herramientas Excel simples y listas para usar en manufactura, costos, personal y operaciones — o [**visita la tienda completa de Theseus Workshop**](https://theseusworkshop.com?utm_source=github&utm_medium=GitHub%20README):

### Manufactura, Inventario y Cadena de Suministro

* [**manufacturing-capacity-planning-template**](https://github.com/HyVoid/manufacturing-capacity-planning-template) — *¿Se está utilizando eficientemente la capacidad laboral o necesitas ajustar personal y turnos?* Transforma planes de producción y datos laborales en utilización de capacidad, asignación de costos y decisiones de dotación.
* [**landed-cost-calculator-excel**](https://github.com/HyVoid/landed-cost-calculator-excel) — *¿Por qué difiere el costo puesto en almacén por SKU frente a las facturas de flete y dónde se pierde margen?* Concilia y audita asignaciones de fletes, aranceles y costos de importación.
* [**warehouse-billing-excel-template**](https://github.com/HyVoid/warehouse-billing-excel-template) — *¿Son exactos y auditables los cobros de almacenaje?* Convierte registros de almacenamiento, manejo y transporte en estados de facturación claros para clientes.
* [**cin7-excel-reporting-template**](https://github.com/HyVoid/cin7-excel-reporting-template) — *¿Qué te dicen realmente tus datos operativos de Cin7 sobre el negocio?* Traduce exportaciones de inventario y operación de Cin7 en indicadores accionables.

### Costos, Licitaciones y Flujo de Caja de Proyectos

* [**commercial-hvac-plumbing-bid-estimator**](https://github.com/HyVoid/commercial-hvac-plumbing-bid-estimator) — *¿Cuál es un precio de oferta defendible y auditable para un proyecto comercial MEP?* Estima y controla costos comerciales desde el cómputo métrico hasta la propuesta final.
* [**Schedule-Driven-Construction-Cash-Curve-Workbook**](https://github.com/HyVoid/Schedule-Driven-Construction-Cash-Curve-Workbook) — *¿Cómo evolucionará el flujo de caja y el avance planificado de tu obra?* Convierte cronogramas y presupuestos de construcción en curvas S automatizadas y pronósticos de costos.
* [**project-time-tracking-excel-template**](https://github.com/HyVoid/project-time-tracking-excel-template) — *¿Qué proyectos activos se están desviando en tiempo, costo o margen?* Analiza asignación de horas laborales y rentabilidad en todo el portafolio.

### Personal, Turnos y Desempeño de Equipos

* [**workforce-planning-payroll-excel-dashboard**](https://github.com/HyVoid/workforce-planning-payroll-excel-dashboard) — *¿Qué departamentos están consumiendo su capacidad anual demasiado rápido antes de que se disparen las horas extra?* Consolida nómina, horas contratadas, ratios de horas extra y utilización.
* [**crew-scheduling-excel-template**](https://github.com/HyVoid/crew-scheduling-excel-template) — *¿Podrá tu cuadrilla actual absorber los cambios y solapamientos de proyectos?* Proyecta demanda de cuadrillas y brechas de personal a 12 meses.
* [**employee-performance-dashboard-excel**](https://github.com/HyVoid/employee-performance-dashboard-excel) — *¿Qué proyectos o colaboradores requieren intervención temprana antes de incumplir plazos?* Conecta planificación anual, seguimiento de ejecución y evaluaciones ponderadas.

### Hostelería, Propiedades y Operaciones Especializadas

* [**Caf-audit-tool-for-efficient-reviews**](https://github.com/HyVoid/Caf-audit-tool-for-efficient-reviews) — *¿Qué brecha operativa está haciendo perder más ingresos en tu cafetería?* Convierte auditorías estructuradas en puntajes ponderados, estimación de fugas financieras y plan de acción.
* [**Restaurant-Menu-Configuration-Modifier-Pricing-Toolkit**](https://github.com/HyVoid/Restaurant-Menu-Configuration-Modifier-Pricing-Toolkit) — *¿Existen errores ocultos en precios de modificadores y tamaños que afectan tu margen?* Centraliza configuración de menús, reglas de precios y datos listos para POS.
* [**rental-property-management-excel-template**](https://github.com/HyVoid/rental-property-management-excel-template) — *¿Qué unidades en alquiler pierden ingresos por vacancia no detectada?* Convierte reservas en ocupación en vivo, alertas de vacancia y tareas de rotación.
* [**hoa-budget-accounting-spreadsheet**](https://github.com/HyVoid/hoa-budget-accounting-spreadsheet) — *¿Se asignan correctamente los fondos de la asociación de propietarios?* Categoriza transacciones y genera reportes claros de variación presupuestaria.
* [**homeowner-management-excel-template**](https://github.com/HyVoid/homeowner-management-excel-template) — *¿Cuál es el costo real total de ser propietario de tu vivienda?* Integra hipoteca, servicios, mantenimiento y mejoras de capital en un solo lugar.
* [**wedding-planner**](https://github.com/HyVoid/wedding-planner) — *¿Qué tareas, proveedores y presupuestos de boda requieren coordinación?* Organiza cronogramas, checklists y control de presupuesto de principio a fin.

---

## Comentarios de Acceso Anticipado, Preguntas y Actualizaciones

Dado que este libro se encuentra en su **fase inicial de desarrollo** y se actualiza activamente hacia nuestra **versión completa para PyMEs de `$59`**, tu experiencia real en planta es fundamental. Ya sea que encuentres un caso borde en una fórmula, necesites adaptar una regla o quieras pedir una función que ahorre tiempo a tu equipo, nos encantará escucharte:

* **Preguntas y ayuda de uso:** [Abrir una discusión](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/questions)
* **Comentarios de Acceso Anticipado e ideas:** [Compartir una idea para futuras actualizaciones](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/ideas)
* **Actualizaciones y hoja de ruta:** [Seguir actualizaciones del producto](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/product-updates)
* **Errores técnicos:** Usa el formulario **Report a bug** en la pestaña *Issues* de este repositorio indicando versión, área afectada, resultado esperado vs. real y pasos reproducibles.

No envíes órdenes de producción reales, números de parte de clientes, condiciones de proveedores, planos de planta ni listas de materiales confidenciales. Utiliza códigos ficticios y un ejemplo sintético pequeño.

## Aviso de Privacidad y Manejo de Datos

Utiliza únicamente ejemplos sintéticos o debidamente anonimizados al reportar un problema. No publiques libros de trabajo reales ni registros de clientes, proveedores, empleados, producción, nómina o transacciones, ni credenciales o capturas de pantalla con información sensible en issues o discusiones públicas de GitHub.

Para herramientas en navegador, no asumas comportamientos de almacenamiento o transmisión únicamente por la interfaz visual. Revisa la implementación vigente y, ante cualquier duda, realiza tus pruebas únicamente con datos sintéticos.

## Licencia

Este proyecto se distribuye bajo la **Licencia Apache 2.0**. Consulta el archivo `LICENSE` del repositorio para conocer los términos aplicables.
