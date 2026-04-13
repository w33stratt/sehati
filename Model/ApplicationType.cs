using System;
using System.Collections.Generic;
using System.Linq;
using System.Runtime.Serialization;
using System.Text;
using System.Threading.Tasks;

namespace Model
{
    public enum ApplicationType
    {
        [EnumMember(Value = "BA-Pembangunan-Tersus-Tuks")]
        BAPembangunanTersusTuks = 10,

        [EnumMember(Value = "Pembangunan-Tersus-Tuks")]
        PembangunanTersusTuks = 20,
    }
}
