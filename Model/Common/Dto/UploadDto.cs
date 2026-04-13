using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Common.Dto
{
    public class UploadDto
    {
        public IFormFile File { get; set; }
    }
}
