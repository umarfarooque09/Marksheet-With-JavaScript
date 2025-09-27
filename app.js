var userName = prompt("Enter Your Name");
var rollnum = prompt("Enter Your Roll Number");
if (!isNaN(userName) || userName=="")  {
        alert("Plz Correct Your Name First");
} 

else if(isNaN(rollnum) || rollnum==""){
        alert("Plz Correct Your Roll Number First");

}

else {
        var englishMarks = +prompt("Enter Your Marks In English");
        var mathMarks, urduMarks;

        if (isNaN(englishMarks) || englishMarks === "" || englishMarks < 0 || englishMarks > 100) {
                alert("Plz Enter Correct English Marks");
        } else {
                mathMarks = +prompt("Enter Your Maths Marks");
                if (isNaN(mathMarks) || mathMarks === "" || mathMarks < 0 || mathMarks > 100) {
                        alert("Plz Enter Correct Maths Marks");
                } else {
                        urduMarks = +prompt("Enter Your Urdu Marks");
                        if (isNaN(urduMarks) || urduMarks === "" || urduMarks < 0 || urduMarks > 100) {
                                alert("Plz Enter Correct Urdu Marks");
                        } else {
                                var totalMarks = englishMarks + mathMarks + urduMarks;
                                var percentage = (totalMarks / 300) * 100;
                                var grade = "";

                                if (percentage >= 90) grade = "Grade: A1";
                                else if (percentage >= 80) grade = "Grade: A";
                                else if (percentage >= 70) grade = "Grade: B";
                                else if (percentage >= 60) grade = "Grade: C";
                                else if (percentage >= 50) grade = "Grade: D";
                                else grade = "Grade: Fail";
                                document.writeln(` <div class="marksheet" style=" background: #fff; padding: 30px; border-radius: 12px; max-width: 850px; margin: 40px auto; box-shadow: 0 8px 20px rgba(0,0,0,0.15); border: 4px solid #0044cc;">
        <!-- Header -->
        <div class="header" style=" background: linear-gradient(90deg, #0044cc, #0066ff); color: white; padding: 15px; border-radius: 8px; text-align: center; margin-bottom: 25px;">
            <h2 style="   margin: 0; font-weight: bold; letter-spacing: 2px;">PAEC Model Elementary School</h2>
            <p class="mb-0">Annual Examination Marksheet - 2025</p>
        </div>

        <!-- Student Information -->
        <div class="row align-items-start">
            <!-- Student Details -->
            <div class="col-md-8">
                <table class="table table-borderless">
                    <tbody>
                        <tr>
                            <th scope="row"  style=" vertical-align: middle;">Name:</th>
                            <td style=" vertical-align: middle;">${userName}</td>
                        </tr>
                        <tr>
                            <th scope="row" style=" vertical-align: middle;">Roll No:</th>
                            <td style=" vertical-align: middle;">${rollnum}</td>
                        </tr>
                        <tr>
                            <th scope="row" style=" vertical-align: middle;">Class:</th>
                            <td style=" vertical-align: middle;">10th Grade</td>
                        </tr>
                        <tr>
                            <th scope="row" style=" vertical-align: middle;">Session:</th>
                            <td style=" vertical-align: middle;">2024-2025</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- Student Photo -->
            <div class="col-md-4 text-md-end">
                <div class="student-photo" style="width:65%;  border: 3px solid #0044cc; border-radius: 10px; text-align: center; background: #fff;">
                    <img src="./assets/photo-1696505523865-84c7c9372901.jpg" alt="Student Photo" style="  width: 100%; height: 170px; object-fit: cover; border-radius: 5px;">
                </div>
            </div>
        </div>

        <!-- Marks Section -->
        <h5 class="mt-4">Marks Obtained</h5>
        <table class="table table-bordered text-center">
            <thead style="  background: #0044cc; color: white;">
                <tr>
                    <th style=" vertical-align: middle; background:#bacee8;">Subject</th>
                    <th style=" vertical-align: middle; background:#bacee8;">Max Marks</th>
                    <th style=" vertical-align: middle; background:#bacee8;">Marks Obtained</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td style=" vertical-align: middle;  background-color:black; color:white;">English</td>
                    <td style=" vertical-align: middle; background-color:#0044cc; color:white;">100</td>
                    <td style=" vertical-align: middle;  background-color:#0044cc; color:white;">${englishMarks}</td>
                </tr>
                <tr>
                    <td style=" vertical-align: middle;  background-color:black; color:white;">Mathematics</td>
                    <td style=" vertical-align: middle;  background-color:#0044cc; color:white;">100</td>
                    <td style=" vertical-align: middle; background-color:#0044cc; color:white;">${mathMarks}</td>
                </tr>
                <tr>
                    <td style=" vertical-align: middle;  background-color:black; color:white;">Urdu</td>
                    <td style=" vertical-align: middle; background-color:#0044cc; color:white;">100</td>
                    <td style=" vertical-align: middle; background-color:#0044cc; color:white;">${urduMarks}</td>
                </tr>
                <tr class="table-light">
                    <td style=" vertical-align: middle; background-color:black; color:white;"><strong>Total</strong></td>
                    <td style=" vertical-align: middle; background-color:#0044cc; color:white;"><strong>300</strong></td>
                    <td style=" vertical-align: middle; background-color:#0044cc; color:white;"><strong>${totalMarks}</strong></td>
                </tr>
            </tbody>
        </table>

<!-- Fixed & Professional Percentage & Grade Section -->
<div style="margin-top:20px; text-align:center; font-family:Arial, sans-serif;">
  
  <div style="display:inline-flex; gap:15px; flex-wrap:wrap; justify-content:center;">
    
    <!-- Percentage Badge -->
    <span style="background:#0044cc; color:#fff; padding:8px 18px; border-radius:20px; font-size:0.9rem; font-weight:600; box-shadow:0 2px 5px rgba(0,0,0,0.15); margin-top:20px;">
      Percentage: ${parseInt(percentage)}    </span>
    
    <!-- Grade Badge -->
    <span style="background:#28a745; color:#fff; padding:8px 18px; border-radius:20px; font-size:0.9rem; font-weight:600; box-shadow:0 2px 5px rgba(0,0,0,0.15); margin-top:20px;">
 ${grade}
    </span>
    
  </div>
</div>





        <!-- Footer -->
        <div class="footer d-flex justify-content-between" style=" margin-top: 40px;">
            <div class="signature-line" style=" display: inline-block; border-top: 2px solid #000; width: 200px; margin-top: 50px; text-align: center; font-size: 0.9rem;">Parent's Signature</div>
            <div class="signature-line" style=" display: inline-block; border-top: 2px solid #000; width: 200px; margin-top: 50px; text-align: center; font-size: 0.9rem;">Principal Signature</div>
        </div>
    </div>
`);
                        }
                }
        }
}

