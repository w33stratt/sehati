using MediatR;
using Model;
using Model.Layanan;
using System.Collections.Generic;

namespace ServiceSehati.Mediators
{
    public class TaskAssignedEvent : INotification
    {
        public long Id { get; set; }
        public string Number { get; set; }
        public int NextStatusNumber { get; set; }
        public string SatuanKerjaCode { get; set; }
        public ApprovalStatus? ApprovalStatus { get; set; }
        public LayananType LayananType { get; set; }
        public List<Employee> Employees { get; set; } = [];
    }

    public class TersusTaskAssignedEvent : TaskAssignedEvent { }
    public class TuksTaskAssignedEvent : TaskAssignedEvent { }    
    public class GarisPantaiTaskAssignedEvent : TaskAssignedEvent { }
    public class EblankoTaskAssignedEvent : TaskAssignedEvent { }

    public class KerjaKerukTaskAssignedEvent : TaskAssignedEvent { }
    public class KerjaReklamasiTaskAssignedEvent : TaskAssignedEvent { }
    public class KerjaKerukReklamasiTaskAssignedEvent : TaskAssignedEvent { }
    public class PembangunanInstalasiPerairanTaskAssignedEvent : TaskAssignedEvent { }
    public class PembongkaranInstalasiPerairanTaskAssignedEvent : TaskAssignedEvent { }
    public class SuttTaskAssignedEvent : TaskAssignedEvent { }
    public class PemanfaatanInstalasiPerairanTaskAssignedEvent : TaskAssignedEvent { }
    public class SalvageTaskAssignedEvent : TaskAssignedEvent { }

    public class RsoTaskAssignedEvent : TaskAssignedEvent
    {
        public Company Company { get; set; }
    }

    public class SiukakTaskAssignedEvent : TaskAssignedEvent
    {
        public Company Company { get; set; }
    }
}
