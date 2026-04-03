export default class Team {
    constructor(){
        this.members = new Set();
    }

    add(character){
        if(this.members.has(character)){
            throw Error ('Этот персоонаж уже был выбран')
        }
        this.members.add(character)
    }

    addAll(...characters) {
        characters.forEach(character => {
            this.members.add(character)
        })       
    }

    toArray() {
        const arr = [...this.members]
        return arr
    }
    // Первое задание 
    /*iterator(){
        const arr = this.toArray()
        let from  = 0
        const to  = arr.length
        return {
            next(){
                if(from === to) {
                    return {
                        done: true
                    }
                }
                return {
                    value: arr[from++],
                    done: false
                }               

            }
        }
    }

    [Symbol.iterator]() {
        return this.iterator();
    }*/

    // Второе задание 
    *generator () {        
        for (const member of this.members) {
             yield member;
        }
    }  
    
    // Третье задание 
    canIterate(testedCode){
        const test = testedCode;
        if(test[Symbol.iterator]) {
            console.log('true')
        } else {
            console.log('false')
        }
    }




}