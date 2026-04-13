using System;

namespace ServiceSehati.Helpers
{
    public static class DateHelper
    {
        public static DateTime? GetUtcToday(DateTime? date)
        {
            if (!date.HasValue)
                return null;

            return new DateTime(date.Value.Year, date.Value.Month, date.Value.Day, 0, 0, 0, DateTimeKind.Utc);
        }

        public static DateTime GetUtcToday(DateTime date)
        {
            return new DateTime(date.Year, date.Month, date.Day, 0, 0, 0, DateTimeKind.Utc);
        }
    }
}
