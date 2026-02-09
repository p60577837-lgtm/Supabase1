const _supabase = supabase.createClient(
    'https://wdoqyqllfqmggwxwmubs.supabase.co', 
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indkb3F5cWxsZnFtZ2d3eHdtdWJzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA1OTUyOTksImV4cCI6MjA4NjE3MTI5OX0.vKbO9Ge3bHbcgaJKJ6LYYuEu9yUBEkinMOfXPHwRzrY'
);

document.getElementById('submitBtn').addEventListener('click', async () => {
    const name = document.getElementById('name').value;
    const interest = document.getElementById('interest').value;

    const { data, error } = await _supabase
        .from('students')
        .insert([{ name: name, interest: interest }]);

    if (error) {
        alert("Error: " + error.message);
    } else {
        alert("Success! Check your Supabase Dashboard.");
    }
});

