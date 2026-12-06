document.addEventListener("DOMContentLoaded", () => {
  // Configuración única de temas fijos basados en fechas y horas
  const seasonalPalettes = [
    {
      name: "Navideño",
      className: "theme-christmas",
      monthRange: [11, 11], // El Mes - 1 (ejemplo: 11 (12 - 1) = Diciembre)
      dayRange: null,
      lastDaysOfMonth: -1,
      hourRange: null
    },
    {
      name: "Fiestas Patrias",
      className: "theme-fiesta-patrias",
      monthRange: [8, 8], // Septiembre
      dayRange: null,
      lastDaysOfMonth: -1,
      hourRange: null
    }
  ];

  const htmlElement = document.documentElement;

  /**
   * Elimina todas las clases de temas estacionales del elemento raíz (<html>).
   */
  function removeAllThemeClasses() {
    seasonalPalettes.forEach((palette) => {
      htmlElement.classList.remove(palette.className);
    });
  }

  /**
   * Calcula la cantidad total de días en un mes y año específicos.
   * @param {number} year - Año completo (ej. 2026)
   * @param {number} month - Mes indexado en 0 (0 = Enero, 11 = Diciembre)
   * @returns {number} Cantidad de días en el mes
   */
  function getDaysInMonth(year, month) {
    return new Date(year, month + 1, 0).getDate();
  }

  /**
   * Evalúa la fecha y hora actual para encontrar el tema estacional más específico.
   * @param {Date} currentDate - Objeto Date con la fecha y hora a evaluar
   * @returns {Object|null} El objeto del tema coincidente o null si no aplica ninguno
   */
  function getMatchingDateTheme(currentDate) {
    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();
    const currentDayOfMonth = currentDate.getDate();
    const currentHourOfDay = currentDate.getHours();

    let bestMatch = null;
    let highestSpecificityScore = -1;

    seasonalPalettes.forEach((palette) => {
      let matches = true;
      let specificityScore = 0;

      // 1. Validación por rango de meses (0 - 11)
      if (palette.monthRange) {
        const [startMonth, endMonth] = palette.monthRange;
        if (currentMonth < startMonth || currentMonth > endMonth) {
          matches = false;
        } else {
          specificityScore += 1;
        }
      }

      // 2. Validación por días (últimos días del mes o rango de días específico)
      if (matches) {
        if (palette.lastDaysOfMonth !== -1 && palette.lastDaysOfMonth !== null) {
          const totalDaysInMonth = getDaysInMonth(currentYear, currentMonth);
          const startDayForRange = totalDaysInMonth - palette.lastDaysOfMonth + 1;

          if (currentDayOfMonth < startDayForRange || currentDayOfMonth > totalDaysInMonth) {
            matches = false;
          } else {
            specificityScore += 4;
          }
        } else if (palette.dayRange) {
          const [startDay, endDay] = palette.dayRange;
          if (currentDayOfMonth < startDay || currentDayOfMonth > endDay) {
            matches = false;
          } else {
            specificityScore += 4;
          }
        }
      }

      // 3. Validación por rango de horas (0 - 23)
      if (matches && palette.hourRange) {
        const [startHour, endHour] = palette.hourRange;
        if (currentHourOfDay < startHour || currentHourOfDay > endHour) {
          matches = false;
        } else {
          specificityScore += 8;
        }
      }

      // Selecciona el tema con mayor especificidad si hay múltiples coincidencias
      if (matches && specificityScore > highestSpecificityScore) {
        highestSpecificityScore = specificityScore;
        bestMatch = palette;
      }
    });

    return bestMatch;
  }

  /**
   * Comprueba la fecha actual y aplica o limpia la clase CSS correspondiente.
   */
  function applyDateTheme() {
    try {
      const currentDate = new Date();
      const matchedTheme = getMatchingDateTheme(currentDate);

      removeAllThemeClasses();

      if (matchedTheme) {
        htmlElement.classList.add(matchedTheme.className);
      }
    } catch (error) {
      console.error("Error al evaluar o aplicar el tema por fecha:", error);
    }
  }

  // Ejecución inicial al cargar el DOM
  applyDateTheme();
});