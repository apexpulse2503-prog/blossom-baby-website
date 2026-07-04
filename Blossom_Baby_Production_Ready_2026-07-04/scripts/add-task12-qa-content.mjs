import fs from 'node:fs';
import path from 'node:path';

const translations = {
  en: {
    'system.loading': 'Loading…',
    'forms.submitting': 'Sending…',
    'forms.success': 'Thank you. Your request has been received.',
    'forms.error': 'We could not submit this form. Please try again.',
    'navigation.openMenu': 'Open navigation',
    'navigation.closeMenu': 'Close navigation',
    'system.errorTitle': 'Something went wrong',
    'system.retry': 'Try again',
  },
  ua: {
    'system.loading': 'Завантаження…',
    'forms.submitting': 'Надсилання…',
    'forms.success': 'Дякуємо. Ваш запит отримано.',
    'forms.error': 'Не вдалося надіслати форму. Спробуйте ще раз.',
    'navigation.openMenu': 'Відкрити навігацію',
    'navigation.closeMenu': 'Закрити навігацію',
    'system.errorTitle': 'Щось пішло не так',
    'system.retry': 'Спробувати ще раз',
  },
  ru: {
    'system.loading': 'Загрузка…',
    'forms.submitting': 'Отправка…',
    'forms.success': 'Спасибо. Ваш запрос получен.',
    'forms.error': 'Не удалось отправить форму. Попробуйте ещё раз.',
    'navigation.openMenu': 'Открыть навигацию',
    'navigation.closeMenu': 'Закрыть навигацию',
    'system.errorTitle': 'Что-то пошло не так',
    'system.retry': 'Попробовать снова',
  },
  pl: {
    'system.loading': 'Ładowanie…',
    'forms.submitting': 'Wysyłanie…',
    'forms.success': 'Dziękujemy. Twoje zgłoszenie zostało odebrane.',
    'forms.error': 'Nie udało się wysłać formularza. Spróbuj ponownie.',
    'navigation.openMenu': 'Otwórz nawigację',
    'navigation.closeMenu': 'Zamknij nawigację',
    'system.errorTitle': 'Coś poszło nie tak',
    'system.retry': 'Spróbuj ponownie',
  },
  de: {
    'system.loading': 'Wird geladen…',
    'forms.submitting': 'Wird gesendet…',
    'forms.success': 'Vielen Dank. Ihre Anfrage ist eingegangen.',
    'forms.error': 'Das Formular konnte nicht gesendet werden. Bitte versuchen Sie es erneut.',
    'navigation.openMenu': 'Navigation öffnen',
    'navigation.closeMenu': 'Navigation schließen',
    'system.errorTitle': 'Etwas ist schiefgelaufen',
    'system.retry': 'Erneut versuchen',
  },
  es: {
    'system.loading': 'Cargando…',
    'forms.submitting': 'Enviando…',
    'forms.success': 'Gracias. Hemos recibido tu solicitud.',
    'forms.error': 'No se pudo enviar el formulario. Inténtalo de nuevo.',
    'navigation.openMenu': 'Abrir navegación',
    'navigation.closeMenu': 'Cerrar navegación',
    'system.errorTitle': 'Algo salió mal',
    'system.retry': 'Intentar de nuevo',
  },
};

for (const [locale, messages] of Object.entries(translations)) {
  const file = path.resolve(`src/translations/${locale}/messages.ts`);
  let source = fs.readFileSync(file, 'utf8');
  for (const [key, value] of Object.entries(messages)) {
    if (source.includes(`"${key}"`)) continue;
    source = source.replace(
      /\n};\nexport default messages;\s*$/,
      `,\n  ${JSON.stringify(key)}: ${JSON.stringify(value)}\n};\nexport default messages;\n`,
    );
  }
  fs.writeFileSync(file, source);
}

console.log('TASK_12 QA translations added');
