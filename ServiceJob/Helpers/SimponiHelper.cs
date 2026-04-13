using System;
using System.Globalization;

namespace ServiceJob.Helpers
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
            var result = DateTime.ParseExact(date, "yyyy-MM-dd HH:mm:ss", CultureInfo.InvariantCulture);
            return new DateTime(result.AddHours(-7).Ticks, DateTimeKind.Utc);
        }

		public static DateTime? DeserializeNullableSimponiDate(string date)
		{
            if (string.IsNullOrWhiteSpace(date)) 
                return null;
			return DeserializeSimponiDate(date);
		}
	}
}
