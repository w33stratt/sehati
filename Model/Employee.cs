using MicrovacWebCore;
using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model
{
    public class Employee : IModel<string>
    {
        [Key]
        public string Id { get; set; }
        public string Nip { get; set; }
        public string Nik { get; set; }
        public string Name { get; set; }
        public string Email { get; set; }
        public string PhoneNumber { get; set; }
        public string StructuralPosition { get; set; }
        public string FunctionalPosition { get; set; }
        public bool IsActive { get; set; }
        public bool IsPositionUpdated { get; set; }
        public DateTime? DeletedAt { get; set; }

        [ForeignKey(nameof(FkSatuanKerjaId))]
        public SatuanKerja SatuanKerja { get; set; }
        public string FkSatuanKerjaId { get; set; }

        public SehatiUser SehatiUser { get; set; }
    }
}
