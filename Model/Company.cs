using MicrovacWebCore;
using Model.Common;
using System;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model
{
    public class Company : IModel<string>
    {
        public string Id { get; set; }
        public string Nib { get; set; }        
        public string Name { get; set; }
        public string Npwp { get; set; }
        public NibStatus NibStatus { get; set; }
        public DateTime NibDate { get; set; }        
        public string PhoneNumber { get; set; }
        public string Email { get; set; }
        public string Address { get; set; }
        public BusinessType BusinessType { get; set; }        

        [ForeignKey(nameof(FkRegionId))]
        public Region Region { get; set; }
        public string FkRegionId { get; set; }
    }
}
