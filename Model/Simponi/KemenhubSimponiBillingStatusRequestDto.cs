using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Simponi
{
    public class KemenhubSimponiBillingStatusRequestDto
    {
        [JsonProperty("KodeBillingSimponi")]
        public string KodeBillingSimponi { get; set; }

		[JsonProperty("KodeKL")]
		public string KodeKL { get; set; }

		[JsonProperty("KodeEselon")]
        public string KodeEselon1 { get; set; }

        [JsonProperty("KodeSatker")]
        public string KodeSatker { get; set; }

        [JsonProperty("NoInvoice")]
        public string NoInvoice { get; set; }        
    }
}
