using CounterQuote.Api.Data;
using CounterQuote.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CounterQuote.Api.Services;

namespace CounterQuote.Api.Controllers;

[ApiController]
[Route("api/jobs")]
public class JobsController(AppDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<List<Job>> GetAll() => await db.Jobs.AsNoTracking().OrderByDescending(j => j.Id).ToListAsync();

    [HttpGet("{id:int}")]
    public async Task<ActionResult<Job>> Get(int id)
    {
        Job? job = await db.Jobs.FindAsync(id);
        return job is null ? NotFound() : job;
    }





    private static string? ValidateJob(Job job)
{
    if (string.IsNullOrWhiteSpace(job.CustomerName))
        return "Customer name is required.";

    if (!System.Text.RegularExpressions.Regex.IsMatch(
    job.CustomerName.Trim(),
    @"^[\p{L}\p{M}][\p{L}\p{M}\s.'-]{1,99}$"))
      {
        return "Please enter a valid customer name.";
      }

    if (job.Length is null || job.Length <= 0)
        return "Length must be greater than zero.";

    if (job.Width is null || job.Width <= 0)
        return "Width must be greater than zero.";

    if (job.Shape is not ("Rectangle" or "L" or "U"))
        return "Shape must be Rectangle, L or U.";

    

    if (job.Shape == "L" &&
        (job.Depth is null || job.Depth <= 0 ||
         job.Depth >= job.Length || job.Depth >= job.Width))
        return "L shape depth must be positive and smaller than length and width.";

    if (job.Shape == "U" &&
        (job.Depth is null || job.Depth <= 0 ||
         job.Depth >= job.Width || 2 * job.Depth >= job.Length))
        return "U shape depth is invalid.";

    if (job.Material is not ("Granite" or "Quartz" or "Marble"))
        return "Unsupported material.";

    if (job.EdgeProfile is not ("Eased" or "Bullnose" or "Ogee"))
        return "Unsupported edge profile.";

    if (job.CornerStyle is not ("Standard" or "Rounded" or "Beveled"))
        return "Unsupported corner style.";

    if (job.SinkType is not ("None" or "Single" or "Double"))
        return "Unsupported sink type.";

    return null;
}

    [HttpPost]
    public async Task<ActionResult<Job>> Create(Job job)
    {

        var error = ValidateJob(job);

        if (error is not null)
          return BadRequest(new { message = error });
        job.Id = 0;
        job.CreatedDate = DateTime.UtcNow;
        PricingCalculator.Calculate(job);
        db.Jobs.Add(job);
        await db.SaveChangesAsync();
        return CreatedAtAction(nameof(Get), new { id = job.Id }, job);
    }

    [HttpPut("{id:int}")]
    public async Task<ActionResult<Job>> Update(int id, Job changes)
    {

        var error = ValidateJob(changes);

        if (error is not null)
          return BadRequest(new { message = error });

        Job? job = await db.Jobs.FindAsync(id);
        if (job is null)
            return NotFound();
        
        PricingCalculator.Calculate(changes);

        changes.Id = id;
        changes.CreatedDate = job.CreatedDate;
        db.Entry(job).CurrentValues.SetValues(changes);
        await db.SaveChangesAsync();
        return job;
    }
}
