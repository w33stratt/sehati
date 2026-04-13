using System;
using System.Globalization;

namespace ServiceExternal.Helpers
{
    public static class SimponiHelper
    {
        // UTC TO WIB
        public static string SerializeSimponiDate(DateTime date)
        {
            return date.AddHours(7).ToString("yyyy-MM-dd HH:mm:ss");
        }

        // WIB TO UTC
        public static DateTime DeserializeSimponiDate(string date)
        {
            var formatStrings = new string[] { "yyyy-MM-dd HH:mm:ss", "yyyy-MM-dd HH.mm.ss" };
            DateTime.TryParseExact(date, formatStrings, CultureInfo.InvariantCulture, DateTimeStyles.None, out DateTime dateValue);
            return new DateTime(dateValue.Ticks, DateTimeKind.Utc);
        }

        public static DateTime? DeserializeNullableSimponiDate(string date)
        {
            if (string.IsNullOrWhiteSpace(date))
                return null;
            return DeserializeSimponiDate(date);
        }
    }
}
