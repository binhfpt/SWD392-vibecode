using System;
using System.Collections.Generic;

namespace OSBackend.Presentation.DTO
{
    public class BlogDTO
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public bool IsActive { get; set; }
        public DateTime CreatedAt { get; set; }
        public int PostCount { get; set; }
    }

    public class BlogCreateDTO
    {
        public string Title { get; set; } = string.Empty;
        public bool IsActive { get; set; } = true;
    }

    public class BlogUpdateDTO
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public bool IsActive { get; set; }
    }
}
