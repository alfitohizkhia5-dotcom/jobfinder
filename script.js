let jobs =
JSON.parse(localStorage.getItem("jobs")
)|| []

function addjob() {
    const title =
 document.getElementById("title").value ;
    const company =
 document.getElementById("company")value ; 
   const category =
 document.getElementById("category")value ;

  if(title ===""|| company === "") {
    alert( "isi semua data!") ;
    return; 
  }
  const job = { title, company, category }; 
    jobs.push(job) ;
    localStorage.setItem("jobs",
  JSON.stringify(jobs));
    displayjobs();
 }
 function searchjobs (job => {
    joblinst. innerHTML +=
     <div class="job">
     <h3>$>{job.title</h3>
     <p>${job.company}</p>
     <small>${job.category}</small>
  </div>
  ;
 });
}

displayjobs();
    
            
    
     
 




    






   


