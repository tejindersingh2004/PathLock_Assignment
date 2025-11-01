var builder = WebApplication.CreateBuilder(args);

// 1. Define CORS Policy to allow the React frontend
builder.Services.AddCors(options =>
{
    options.AddPolicy("CorsPolicy",
        policy =>
        {
            // 🛑 Ensure 5173 is the correct port for your React dev server
            policy.WithOrigins("http://localhost:5173") 
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});

// 2. Add services for Controllers (MVC pattern)
builder.Services.AddControllers(); 
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// Must be disabled if you only run on HTTP port 5193/5000, but keep it for completeness
// app.UseHttpsRedirection(); 

// 3. Enable the CORS policy (MUST be before app.UseAuthorization)
app.UseCors("CorsPolicy"); 

app.UseAuthorization();
app.MapControllers(); // Map endpoints from Controllers
app.Run();