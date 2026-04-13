using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Layanan
{
    public enum ApprovalStatus
    {
        Reject, // Ditolak tidak bisa diedit
        Revise, // Revisi, tapi masih bisa dilanjutkan
        Return, // Dikembalikan step sebelumnya
        Approve // Disetujui
    }
}
