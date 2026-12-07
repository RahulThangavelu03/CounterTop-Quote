using CounterQuote.Api.Models;
using CounterQuote.Api.Services;

namespace CounterQuote.Api.Tests;

public class PricingCalculatorTests
{
    [Fact]
    public void Rectangle_price_is_calculated_correctly()
    {
        var job = new Job
        {
            Shape = "Rectangle",
            Length = 120,
            Width = 24,
            Material = "Quartz",
            EdgeProfile = "Ogee",
            CornerStyle = "Rounded",
            SinkType = "Single"
        };

        PricingCalculator.Calculate(job);

        Assert.Equal(1300m, job.MaterialCost);
        Assert.Equal(480m, job.EdgeCost);
        Assert.Equal(32m, job.CornerCost);
        Assert.Equal(150m, job.SinkCost);
        Assert.Equal(1962m, job.TotalPrice);
    }

    [Fact]
    public void L_shape_price_is_calculated_correctly()
    {
        var job = new Job
        {
            Shape = "L",
            Length = 120,
            Width = 60,
            Depth = 24,
            Material = "Granite",
            EdgeProfile = "Bullnose",
            CornerStyle = "Beveled",
            SinkType = "Double"
        };

        PricingCalculator.Calculate(job);

        Assert.Equal(1170m, job.MaterialCost);
        Assert.Equal(360m, job.EdgeCost);
        Assert.Equal(72m, job.CornerCost);
        Assert.Equal(250m, job.SinkCost);
        Assert.Equal(1852m, job.TotalPrice);
    }

    [Fact]
    public void U_shape_price_is_calculated_correctly()
    {
        var job = new Job
        {
            Shape = "U",
            Length = 120,
            Width = 60,
            Depth = 24,
            Material = "Quartz",
            EdgeProfile = "Bullnose",
            CornerStyle = "Rounded",
            SinkType = "Single"
        };

        PricingCalculator.Calculate(job);

        Assert.Equal(2080m, job.MaterialCost);
        Assert.Equal(432m, job.EdgeCost);
        Assert.Equal(64m, job.CornerCost);
        Assert.Equal(150m, job.SinkCost);
        Assert.Equal(2726m, job.TotalPrice);
    }
}