using Model.Common;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Layanan.EBLANKO;

// PANDU DAN TUNDA KAPAL
public class EblankoBerthingContributionService : BaseEntity<long>
{

    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public EblankoBerthingSubCategory SubCategory { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public Eblanko Entity { get; set; }
    public long FkEntityId { get; set; }
}
