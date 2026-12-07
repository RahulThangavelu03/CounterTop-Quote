
using CounterQuote.Api.Controllers;
using CounterQuote.Api.Data;
using CounterQuote.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;

namespace CounterQuote.Api.Tests;

public class JobsControllerTests : IDisposable
{
    private readonly SqliteConnection _connection = new("Data Source=:memory:");

    public JobsControllerTests()
    {
        _connection.Open();

        using AppDbContext db = CreateDb();
        db.Database.Migrate();
    }

    public void Dispose() => _connection.Dispose();

    private AppDbContext CreateDb() =>
        new(new DbContextOptionsBuilder<AppDbContext>()
            .UseSqlite(_connection).Options);

    [Fact]
    public async Task Created_job_can_be_read_back()
    {
        using (AppDbContext db = CreateDb())
        {
            await new JobsController(db).Create(new Job
            {
                CustomerName = "Rivera",
                Material = "Quartz",
                Shape = "Rectangle",
                Length = 120,
                Width = 24,
                EdgeProfile = "Eased",
                CornerStyle = "Standard",
                SinkType = "None"
            });
        }

        using AppDbContext readDb = CreateDb();

        Job job = Assert.Single(
            await new JobsController(readDb).GetAll());

        Assert.Equal("Rivera", job.CustomerName);
        Assert.Equal("Quartz", job.Material);
        Assert.Equal("Rectangle", job.Shape);
        Assert.NotNull(job.TotalPrice);
    }

    [Fact]
    public async Task Updating_a_job_saves_changes_and_keeps_its_created_date()
    {
        using (AppDbContext db = CreateDb())
        {
            db.Jobs.Add(new Job
            {
                CustomerName = "Rivera",
                Material = "Quartz",
                Shape = "Rectangle",
                Length = 120,
                Width = 24,
                EdgeProfile = "Eased",
                CornerStyle = "Standard",
                SinkType = "None",
                CreatedDate = new DateTime(2026, 1, 2)
            });

            db.SaveChanges();

            int id = db.Jobs.Single().Id;

            var result = await new JobsController(db).Update(id, new Job
            {
                CustomerName = "Rivera",
                Material = "Marble",
                Shape = "Rectangle",
                Length = 120,
                Width = 24,
                EdgeProfile = "Bullnose",
                CornerStyle = "Rounded",
                SinkType = "Single"
            });

            if (result.Result is BadRequestObjectResult badRequest)
            {
                throw new Exception(
                    System.Text.Json.JsonSerializer.Serialize(badRequest.Value)
                );
            }
        }

        using AppDbContext readDb = CreateDb();

        Job job = readDb.Jobs.Single();

        Assert.Equal("Marble", job.Material);
        Assert.Equal(new DateTime(2026, 1, 2), job.CreatedDate);
        Assert.NotNull(job.TotalPrice);
    }
}
