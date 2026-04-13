using System;

namespace Model.Layanan.EBLANKO;

[Flags]
public enum EblankoCategory
{
    None = 0,
    JasaAlat = 1, //Single
    JasaBarang = 2,
    JasaKapal = 4,
    JasaKenavigasianUangRambu = 8,
    JasaKenavigasianVesselTrafficService = 16,
    JasaKepelabuhananLainnya = 32,
    JasaKonsesi = 64, //Single
    JasaPerkapalanDanKepelautan = 128,
    JasaBongkarMuat = 256, //Single
    JasaMasterKabel = 512,
    KontribusiPelayananJasaPemanduanDanPenundaanKapal = 1024, //Single
    Global = 2048, //Single
    JasaPenggunaanPerairan = 4096 //Single
}
