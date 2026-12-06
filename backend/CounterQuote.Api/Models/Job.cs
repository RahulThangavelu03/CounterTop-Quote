using System.ComponentModel.DataAnnotations;

namespace CounterQuote.Api.Models;

public class Job
{
    public int Id { get; set; }

    [Required]
    public string CustomerName { get; set; } = "";

    public string Material { get; set; } = "";

    public DateTime CreatedDate { get; set; }



    // Countertop configuration
    public string? Shape { get; set; }

    public double? Length { get; set; }

    public double? Width { get; set; }

    public double? Depth { get; set; }

    public string? EdgeProfile { get; set; }

    public string? CornerStyle { get; set; }

    public string? SinkType { get; set; }

    // Saved price breakdown
    public decimal? MaterialCost { get; set; }

    public decimal? EdgeCost { get; set; }

    public decimal? CornerCost { get; set; }

    public decimal? SinkCost { get; set; }

    public decimal? TotalPrice { get; set; }

}
