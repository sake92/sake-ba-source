# Hajka

Glasovni kviz na [sake.ba/hajka](https://sake.ba/hajka/). Kod je u `static/hajka`, prepoznavanje govora radi u browseru
([tinyasr](https://github.com/dkaraush/tinyasr), Apache-2.0).

    hajka/fetch-vendor.sh                         # jednom; model nije u gitu, CI ga skida pri objavi
    flatmark serve                                # http://localhost:5555/hajka/
    node --test hajka/*.test.mjs
