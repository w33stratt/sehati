using Model.Common;
using System.ComponentModel.DataAnnotations;

namespace Model
{
    public class LayananCounter : BaseEntity<long>
    {
        public int Year { get; set; }
        public LayananType Type { get; set; }
        public string SatuanKerjaCode { get; set; }        
        public string Format { get; set; }             
        public bool IsPermit { get; set; }

        [ConcurrencyCheck]
        public long Counter { get; set; }        
    }
}
