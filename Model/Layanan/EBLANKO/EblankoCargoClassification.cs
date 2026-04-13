using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Layanan.EBLANKO;
public enum EblankoCargoClassification
{
    LiquidBulk = 10, // CURAH BASAH
    SolidBulk = 20, // CURAH KERING
    Unitized = 30, // UNITIZED
    FluidBulk = 40, // CURAH CAIR
    BreakBulk = 50, // BREAK BULK
    Pipe = 60, // PIPA
}
