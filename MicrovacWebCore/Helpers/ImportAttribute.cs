using System;

namespace MicrovacWebCore.Helpers
{
    public class ImportAttribute : Attribute
    {
        public string Type { get; }

        public ImportAttribute(string type)
        {
            Type = type;
        }
    }
}