export default function formatDate(date, withYear = true) {
  const options = { day: 'numeric', month: 'long', timeZone: 'UTC' };
  if (withYear) options.year = 'numeric';
  return new Date(date).toLocaleDateString('ar-EG', options);
}
