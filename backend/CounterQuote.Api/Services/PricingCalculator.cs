using CounterQuote.Api.Models;

namespace CounterQuote.Api.Services;

public static class PricingCalculator
{
    public static void Calculate(Job job)
    {
        decimal materialRate = job.Material switch
        {
            "Granite" => 45m,
            "Quartz" => 65m,
            "Marble" => 75m,
            _ => 0m
        };

        decimal edgeRate = job.EdgeProfile switch
        {
            "Eased" => 0m,
            "Bullnose" => 12m,
            "Ogee" => 20m,
            _ => 0m
        };

        decimal cornerRate = job.CornerStyle switch
        {
            "Standard" => 0m,
            "Rounded" => 8m,
            "Beveled" => 12m,
            _ => 0m
        };

        decimal sinkCost = job.SinkType switch
        {
            "None" => 0m,
            "Single" => 150m,
            "Double" => 250m,
            _ => 0m
        };

        decimal length = (decimal)job.Length!.Value;
        decimal width = (decimal)job.Width!.Value;
        decimal depth = (decimal)(job.Depth ?? 0);

        decimal area = job.Shape switch
        {
            "Rectangle" => length * width,
            "L" => length * depth + width * depth - depth * depth,
            "U" => length * depth + 2 * width * depth - 2 * depth * depth,
            _ => 0m
        };

        int cornerCount = job.Shape switch
        {
            "Rectangle" => 4,
            "L" => 6,
            "U" => 8,
            _ => 0
        };

        decimal perimeter = job.Shape == "U"
            ? 2 * length + 4 * width - 2 * depth
            : 2 * (length + width);

        job.MaterialCost = area / 144m * materialRate;
        job.EdgeCost = perimeter / 12m * edgeRate;
        job.CornerCost = cornerCount * cornerRate;
        job.SinkCost = sinkCost;

        job.TotalPrice =
            job.MaterialCost +
            job.EdgeCost +
            job.CornerCost +
            job.SinkCost;
    }
}