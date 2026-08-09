const supabaseUrl = "https://leqdlbtizobftovhflfz.supabase.co";
const supabaseKey = "sb_publishable_gjEO0zE3sHhti3eV8XXRQA_Gtmyk8Qr";

const { createClient } = supabase;
const client = createClient(supabaseUrl, supabaseKey);

// ---- SIGN UP ----
async function signUpUser(firstName, lastName, email, password) {
  const { data, error } = await client.auth.signUp({
    email: email,
    password: password,
    options: {
      data: {
        first_name: firstName,
        last_name: lastName
      }
    }
  });

  if (error) {
    alert("خطأ: " + error.message);
    return null;
  }

  localStorage.setItem('pendingEmail', email);
  window.location.href = "confirm.html";
  return data;
}

// ---- SIGN IN ----
async function signInUser(email, password) {
  const { data, error } = await client.auth.signInWithPassword({
    email: email,
    password: password
  });

  if (error) {
    alert("خطأ: " + error.message);
    return null;
  }

  window.location.href = "index.html";
  return data;
    localStorage.setItem('pendingEmail', email);
  window.location.href = "ux.html";
  return data;
}
