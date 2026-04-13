using Model.Common;
using Model.Interfaces;
using Model.Layanan.TERSUS.Base;
using System;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Penyesuaian
{
    public class PemindahanTersus : BaseEntity<long>, IHasCompany
    {
        public string Token { get; set; }
        public DateTime ExpiredAt { get; set; }

        // THIS IS THE COMPANY THAT IS GIVEN THE TOKEN
        [ForeignKey(nameof(FkCompanyId))]
        public Company Company { get; set; }
        public string FkCompanyId { get; set; }

        // THIS IS THE COMPANY THAT GIVES THE TOKEN
        [ForeignKey(nameof(FkOwnerId))]
        public Company Owner { get; set; }
        public string FkOwnerId { get; set; }

        [ForeignKey(nameof(FkTersusId))]
        public Tersus Tersus { get; set; }
        public long FkTersusId { get; set; }
    }
}
