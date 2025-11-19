function whoLikes(names){
  let count = names.length;

  if(count === 0) return `No one likes this`
    if(count === 1) return `${names[0]} likes this `
      if(count === 2) return`${names[0]}, ${names[1]} Like this`
        if(count === 3) return `${names[0]}, ${names[1]} and ${names[2]} Like this`

         return `${names[0]}, ${names[1]} and ${count - 2} like this`
}

console.log(whoLikes(["Marta", "Peppa", "Luli", "Loli"]));