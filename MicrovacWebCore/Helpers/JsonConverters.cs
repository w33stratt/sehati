using Newtonsoft.Json.Converters;

namespace MicrovacWebCore.Helpers
{
    public class DateFormatConverter : IsoDateTimeConverter
    {
        public DateFormatConverter(string format)
        {
            DateTimeFormat = format;
        }
    }

}
