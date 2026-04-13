using Microsoft.AspNetCore.Http;
using Model;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;


namespace Model.Dto
{
    public class UploadFileDto
    {
        public UploadType Type { get; set; }
        public IFormFile File { get; set; }
    }
}
