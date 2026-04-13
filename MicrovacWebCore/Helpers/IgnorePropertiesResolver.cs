using Newtonsoft.Json;
using Newtonsoft.Json.Serialization;
using System.Collections.Generic;
using System.Reflection;

namespace MicrovacWebCore.Helpers
{
    public class IgnorePropertiesContractResolver : CamelCasePropertyNamesContractResolver
    {
        private readonly HashSet<string> ignoreProperties;

        public IgnorePropertiesContractResolver(IEnumerable<string> ignoreProperties)
        {
            this.ignoreProperties = new HashSet<string>(ignoreProperties);
        }

        protected override JsonProperty CreateProperty(MemberInfo member, MemberSerialization memberSerialization)
        {
            JsonProperty property = base.CreateProperty(member, memberSerialization);
            if (ignoreProperties.Contains(property.PropertyName))
            {
                property.ShouldSerialize = _ => false;
            }
            return property;
        }
    }
}